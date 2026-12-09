"""Check every installer recipe against the real mod zip on GitHub.

Reads out/installer/manifest.json (run `npm run build` first), fetches only the
zip's central directory with HTTP range requests (no full download), applies the
same copy rules YakuzaThaiInstaller.exe applies, and fails if a rule matches no
file or a file listed in `added` would not be produced. Also checks `par` steps
(ParTool.exe and the add folder are in the zip; `/*` expands to subfolders) and
`srmm` (ShinRyuModManager.exe lands in that folder).

Usage:  python -X utf8 scripts/check-installer-recipes.py [path/to/manifest.json]
"""
import json
import struct
import sys
import urllib.request

UA = {'User-Agent': 'yakuzathai-recipe-check'}


def fetch(url, start, end):
    req = urllib.request.Request(url, headers={**UA, 'Range': f'bytes={start}-{end}'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read(), int(r.headers['Content-Range'].split('/')[-1])


def zip_names(url):
    _, total = fetch(url, 0, 0)
    tail, _ = fetch(url, max(0, total - 65558), total - 1)
    i = tail.rfind(b'PK\x05\x06')
    count, cd_size, cd_off = struct.unpack('<HII', tail[i + 10:i + 20])
    if cd_off == 0xFFFFFFFF or count == 0xFFFF:  # zip64
        j = tail.rfind(b'PK\x06\x06')
        count, cd_size, cd_off = struct.unpack('<QQQ', tail[j + 32:j + 56])
    cd, _ = fetch(url, cd_off, cd_off + cd_size - 1)
    names, p = [], 0
    while cd[p:p + 4] == b'PK\x01\x02':
        flags = struct.unpack('<H', cd[p + 8:p + 10])[0]
        n, e, c = struct.unpack('<HHH', cd[p + 28:p + 34])
        name = cd[p + 46:p + 46 + n].decode('utf-8' if flags & 0x800 else 'cp437')
        if not name.endswith('/'):
            names.append(name.replace('\\', '/'))
        p += 46 + n + e + c
    return names, total


def match(names, src):
    """Entries for one rule: at the zip root first, else under a single wrapper folder."""
    def under(prefix):
        full = prefix + src
        return [(nm, nm[len(full):].lstrip('/')) for nm in names if nm == full or nm.startswith(full + '/')]

    hits = under('')
    if hits:
        return hits
    tops = {nm.split('/', 1)[0] for nm in names}
    if len(tops) == 1 and all('/' in nm for nm in names):
        return under(tops.pop() + '/')
    return []


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else 'out/installer/manifest.json'
    manifest = json.load(open(path, encoding='utf-8'))
    bad = 0
    for g in manifest['games']:
        names, total = zip_names(g['url'])
        dests = set()
        problems = []
        for rule in g['copy']:
            hits = match(names, rule['from'])
            if not hits:
                problems.append(f"copy from '{rule['from']}' matches no file")
            for _, rest in hits:
                d = '/'.join(x for x in (rule['to'], rest) if x)
                # exe ปฏิเสธทั้งชุดถ้าสองไฟล์ลงปลายทางเดียวกัน (เทียบแบบไม่สนตัวพิมพ์)
                if d.lower() in {x.lower() for x in dests}:
                    problems.append(f"two files write '{d}'")
                dests.add(d)
        for st in g.get('par', []):
            if not match(names, st['tool']):
                problems.append(f"par tool '{st['tool']}' is not in the zip")
            if st['add'].endswith('/*'):
                base = st['add'][:-2]
                subs = sorted({rest.split('/', 1)[0] for _, rest in match(names, base) if '/' in rest})
                if not subs and not st.get('optional'):
                    problems.append(f"par add '{st['add']}' has no subfolders")
                outs = [st['to'].replace('*', n) for n in subs]
            else:
                if not match(names, st['add']):
                    problems.append(f"par add '{st['add']}' matches no file")
                outs = [st['to']]
            for d in outs:
                if d.lower() in {x.lower() for x in dests}:
                    problems.append(f"two steps write '{d}'")
                dests.add(d)
        if g.get('srmm') and f"{g['srmm']}/ShinRyuModManager.exe" not in dests:
            problems.append(f"srmm: '{g['srmm']}/ShinRyuModManager.exe' is not in the zip output")
        for a in g['added']:
            if a not in dests:
                problems.append(f"added '{a}' is not in the zip output")
        for d in dests:
            if '..' in d.split('/') or ':' in d:
                problems.append(f"unsafe destination '{d}'")
        status = 'OK ' if not problems else 'BAD'
        bad += bool(problems)
        print(f"{status} {g['id']:<8} {g['version']:<8} {total / 1e6:6.0f} MB  {len(dests):4} files")
        for pr in problems:
            print('      ' + pr)
    print(f"\n{len(manifest['games']) - bad}/{len(manifest['games'])} recipes OK")
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
