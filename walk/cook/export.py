"""Collect mesh, texture and path data from the same frame of the full campus."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import shlex
from playwright.sync_api import sync_playwright

source = Path('site')
out = Path('bake')
allowed = {'shapes.json', 'shapes.bin', 'paint.bin', 'field.gz', 'heights.gz',
           'static.json', 'green.json'}


class Local(SimpleHTTPRequestHandler):
    def do_GET(self):
        # Use the dev archive directly. Parsing a second 500 MB base64 string
        # competes with geometry and the large canvases needed for extraction.
        if self.path.partition('?')[0] != '/':
            return super().do_GET()
        body = (source / 'index.html').read_bytes().replace(
            b'<script src="pack.js"></script>',
            b'<script>window.campusDirect=fetch("sent.zip").then(r=>r.arrayBuffer())</script>')
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        name = self.path.removeprefix('/export/')
        if name not in allowed or self.headers.get('Origin') != origin:
            return self.send_error(403)
        with (out / name).open('ab' if self.headers.get('Append') == '1' else 'wb') as f:
            f.write(self.rfile.read(int(self.headers['Content-Length'])))
        self.send_response(204)
        self.end_headers()

    def log_message(self, *args):
        pass


def extract(browser):
    page = browser.new_page(viewport={'width': 1216, 'height': 764}, locale='zh-CN')
    def console(msg):
        if msg.type == 'error' or msg.text.startswith(('progress ', 'ready ')):
            print(msg.text[:220], flush=True)
    page.on('console', console)
    page.on('pageerror', lambda e: print(e, flush=True))
    page.goto(origin + '/?still&q=0&time=10.6&wind=1&at=大榕树',
              wait_until='domcontentloaded', timeout=180000)
    page.wait_for_function("""(window.site && document.body.dataset.ready==='1')
        || document.querySelector('#loader.failed')""", timeout=690000)
    if page.locator('#loader.failed').count():
        raise RuntimeError(page.locator('#stage').inner_text())
    page.evaluate("""() => {
        site.pause()
        site.scene.updateMatrixWorld(true)
        window.vault = async (name, body, append = false) => {
            const response = await fetch('/export/' + name, {
                method:'POST', body, headers:{Append:append?'1':'0'}
            })
            if (!response.ok) throw Error(name)
        }
    }""")
    for script in ('cook/extract.js', 'cook/paints.js', 'paths/capture.js'):
        page.add_script_tag(path=str(Path('walk') / script))
    print(page.evaluate('() => extractCampus(vault, site)'), flush=True)
    colors = page.evaluate('() => extractPaints(vault, window.walkTextures)')
    (out / 'paints.json').write_text(json.dumps(colors, separators=(',', ':')))
    page.evaluate('() => capturePaths(vault, site)')
    print(len(colors), 'textures, mesh and path data ready in', out, flush=True)


if __name__ == '__main__':
    if not (source / 'sent.zip').is_file():
        raise SystemExit('Run npm run restore and npm run dev first.')
    out.mkdir(exist_ok=True)
    handler = partial(Local, directory=str(source))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        origin = 'http://127.0.0.1:' + str(server.server_port)
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            args = shlex.split(os.environ.get('CHROMIUM_ARGS', '--enable-webgl'))
            with sync_playwright() as pw, pw.chromium.launch(args=args, executable_path=os.getenv('CHROMIUM')) as browser:
                extract(browser)
        finally:
            server.shutdown()
