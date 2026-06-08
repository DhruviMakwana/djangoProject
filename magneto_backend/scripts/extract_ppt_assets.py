"""One-off: extract images from Magneto Mall presentation into Frontend/public/images/ppt."""
import os
import re
import zipfile
from xml.etree import ElementTree as ET

PPT_PATH = r"C:\Users\user\Downloads\Magneto Mall Presentation .pptx_20260527_202254_0000.pptx"
OUT_DIR = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "ppt")
)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    exported = {}

    with zipfile.ZipFile(PPT_PATH) as z:
        slide_media = {}
        for sname in sorted(z.namelist()):
            m = re.match(r"ppt/slides/_rels/slide(\d+)\.xml\.rels", sname)
            if not m:
                continue
            sn = int(m.group(1))
            root = ET.fromstring(z.read(sname))
            media = []
            for rel in root:
                target = rel.get("Target", "")
                if "media/" in target:
                    media.append(target.replace("../", "ppt/"))
            slide_media[sn] = media

        for sn, media_list in sorted(slide_media.items()):
            idx = 0
            paths = []
            for mp in media_list:
                if mp not in z.namelist():
                    continue
                ext = os.path.splitext(mp)[1].lower()
                if ext not in (".jpeg", ".jpg", ".png", ".webp"):
                    continue
                idx += 1
                out_ext = ".jpg" if ext == ".jpeg" else ext
                dest = os.path.join(OUT_DIR, f"slide{sn:02d}_{idx}{out_ext}")
                with z.open(mp) as src, open(dest, "wb") as dst:
                    dst.write(src.read())
                paths.append(f"/images/ppt/slide{sn:02d}_{idx}{out_ext}")
            exported[sn] = paths

    for sn in sorted(exported):
        print(f"Slide {sn}: {len(exported[sn])} images")
        for p in exported[sn]:
            print(f"  {p}")


if __name__ == "__main__":
    main()
