import re
import urllib.request

UA = {"User-Agent": "Mozilla/5.0", "Referer": "https://www.bollywoodhungama.com/"}
urls = [
    "https://www.bollywoodhungama.com/movie/peddi/photos/",
    "https://www.themoviedb.org/search/movie?query=peddi+2026",
]
for url in urls:
    html = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode("utf-8", "ignore")
    imgs = [i for i in re.findall(r"https://stat[0-9]\.bollywoodhungama\.in/wp-content/uploads/[^\"'\s>]+\.(?:jpg|jpeg)", html) if "favicon" not in i and "255x" not in i and "165x" not in i and "306x" not in i]
    og = re.search(r'property="og:image" content="([^"]+)"', html)
    print(url[:50], og.group(1) if og else "no og", imgs[:4])
