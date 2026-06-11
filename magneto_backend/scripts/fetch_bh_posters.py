import re
import urllib.request

UA = {"User-Agent": "Mozilla/5.0"}
for q in ["mayaru+bhauji", "dilwala+2026", "dilwala+to+dilwali"]:
    url = f"https://www.bollywoodhungama.com/search/?q={q}"
    try:
        html = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode("utf-8", "ignore")
        links = re.findall(r'href="(/movie/[^"]+|/photos/[^"]+)"', html)[:6]
        imgs = [i for i in re.findall(r"https://stat[0-9]\.bollywoodhungama\.in/wp-content/uploads/[^\"'\s>]+\.(?:jpg|jpeg)", html) if "favicon" not in i][:5]
        print(q, links, imgs)
    except Exception as e:
        print(q, e)
