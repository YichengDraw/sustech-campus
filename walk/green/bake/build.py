"""Offline canopy light transport and streamed leaf buffers. Run on Linux."""
import argparse
import json
import os
from pathlib import Path
import re
import shlex
import shutil
import subprocess
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright
from PIL import Image
import assets

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
PUBLIC = ROOT / "docs/walk/green"


def launch(playwright):
    return playwright.chromium.launch(args=shlex.split(os.environ.get("CHROMIUM_ARGS", "--enable-webgl")))


def project(tmp):
    # Chromium reads the exact Three.js geometry and shader modules used by
    # the site. Intercept all requests in memory without starting a server.
    def serve(route):
        request = route.request
        path = urlsplit(request.url).path.removeprefix("/")
        if request.method == "POST":
            if not re.fullmatch(r"(roots-hi|species[0-5]|project-?\d+_-?\d+)[.]png", path):
                return route.abort()
            (tmp/path).write_bytes(request.post_data_buffer)
            return route.fulfill(status=204)
        if not path:
            return route.fulfill(body="<!doctype html>",content_type="text/html")
        if ".." in Path(path).parts:
            return route.abort()
        if path.startswith("docs/walk/green/"):
            return route.fulfill(path=tmp/path)
        if path.startswith(("walk/green/", "node_modules/three/build/")) and path.endswith(".js"):
            return route.fulfill(path=ROOT/path,content_type="text/javascript")
        return route.abort()

    with sync_playwright() as pw, launch(pw) as browser:
        page = browser.new_page()
        page.on("console",lambda m: print(m.text, flush=True))
        page.route("**/*",serve)
        page.goto("http://127.0.0.1/")
        for name in ["atlas", "ground"]:
            print(page.evaluate("""async name=>{
                const m=await import('/walk/green/bake/'+name+'.js')
                return m.draw()
            }""",name),flush=True)


def rebuild(tmp, args):
    out = tmp / "docs/walk/green"
    out.mkdir(parents=True)
    if args.textures:
        assets.textures(out,args.textures)
    else:
        for name in ["sprig.webp","bark.webp"]:
            shutil.copy2(PUBLIC/name,out/name)
    assets.variants(out)
    if args.scene:
        trees = json.loads((args.scene / "green.json").read_text())
        assets.stands(out,trees)
        assets.beds(out,args.scene)
    else:
        shutil.copytree(PUBLIC/"stands",out/"stands")
        trees = list(assets.decode(out))

    (tmp/"alpha.raw").write_bytes(Image.open(out/"sprig.webp").getchannel(3).tobytes())
    subprocess.run(["node",HERE/"export.mjs"],check=True)
    subprocess.run([os.getenv("CXX","g++"),"-O3","-std=c++17","-fopenmp",
                    *shlex.split(os.getenv("CXXFLAGS","")),HERE/"exposure.cpp",
                    "-o","exposure","-lembree3"],check=True)
    os.environ.setdefault("OMP_NUM_THREADS","4")
    subprocess.run([tmp/"exposure"],check=True)
    assets.exposure(out)
    project(tmp)
    assets.gallery(out)
    assets.terrain(out,trees)
    shutil.copytree(out,PUBLIC,dirs_exist_ok=True)
    if args.scene:
        shutil.copy2(tmp/"bedsData.js",HERE.parent/"bedsData.js")


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scene",type=lambda p: Path(p).resolve(),help="green.json, shapes.json and world.raw directory")
    parser.add_argument("--textures",type=lambda p: Path(p).resolve(),help="bark.jpg and foliage.webp directory")
    parser.add_argument("--variants-only", action="store_true", help="rebuild only the reduced bark and sprig textures")
    args=parser.parse_args()
    if args.variants_only:
        assets.variants(PUBLIC)
        return
    prior=Path.cwd()
    with TemporaryDirectory(dir=ROOT,prefix=".canopy-") as tmp:
        os.chdir(tmp)
        try:
            rebuild(Path(tmp),args)
        finally:
            os.chdir(prior)


if __name__ == "__main__":
    main()
