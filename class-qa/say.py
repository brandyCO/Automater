# The check's log as notes on the run (GitHub keeps 4096 characters a note, 10 a step), and red when something failed.
import os, sys
out = sys.argv[1]
def text(name):
    p = os.path.join(out, name)
    return open(p, encoding='utf8', errors='replace').read() if os.path.exists(p) else ''
log = text('log.txt')
lines = [l[:600] for l in log.splitlines()]
for name in ('errors.txt', 'crashes.txt'):
    t = text(name)
    if t: lines += ['', name] + [l[:400] for l in t.splitlines()[:40]]
notes, cur = [], ''
for l in lines:
    if len((cur + l).encode()) > 3600: notes.append(cur); cur = ''
    cur += l + '\n'
notes.append(cur)
for i, n in enumerate(notes[:10]):
    print(f'::notice title=log {i + 1}::' + n.replace('%', '%25').replace('\r', '%0D').replace('\n', '%0A'))
sys.exit(0 if '] done: 0 failed' in log else 1)
