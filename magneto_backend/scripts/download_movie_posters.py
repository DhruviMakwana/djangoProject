"""Download sharp movie posters (TMDB w780 + Bollywood Hungama) into public/images/movies/."""
import os
import urllib.request

OUT = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "Frontend", "public", "images", "movies")
)
os.makedirs(OUT, exist_ok=True)

UA = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Accept": "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    "Referer": "https://www.bollywoodhungama.com/",
}

# TMDB poster_path at w780
TMDB_W780 = {
    "hai-jawani.jpg": "vmlJvz6qVzYgei2V74GvnmcuQfW.jpg",
    "heman.jpg": "gUqv8mN7bGaBwa3qD1DK8BCo80G.jpg",
    "krishnavataram.jpg": "3dQwU1FaH2VsYFA9U9Shamkr1a8.jpg",
    "bhoot-bangla.jpg": "uU3NXe7QqjJNxVpYPdz8dscFWlj.jpg",
    "obsession.jpg": "rKleYiEj4pFqxedTRWfujLooi84.jpg",
    "bts-arirang.jpg": "tztql23n2UCoM76KyCSKoZxVUL1.jpg",
}

# Scraped from Bollywood Hungama photo / first-look pages
BH_DIRECT = {
    "peddi.jpg": "https://www.bollywoodhungama.com/wp-content/uploads/2026/06/Peddi-05.jpeg",
    "chand-mera-dil.jpg": "https://stat1.bollywoodhungama.in/wp-content/uploads/2026/05/Chand-Mera-Dil-1.jpg",
    "bandar.jpg": "https://stat4.bollywoodhungama.in/wp-content/uploads/2025/12/Bandar.jpeg",
    "pati-patni-aur-woh.jpg": "https://stat4.bollywoodhungama.in/wp-content/uploads/2026/04/Pati-Patni-Aur-Woh-Do-2.jpg",
    "mayaru-bhauji-2.jpg": "https://static.toiimg.com/thumb/msid-130988610,width-600,height-900,imgsize-151683/130988610.jpg",
    "dilwala.jpg": "https://static.toiimg.com/thumb/msid-131608075,width-600,height-900,imgsize-472106/131608075.jpg",
}


def download(url, dest, min_size=5000):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=45) as resp:
        data = resp.read()
    if len(data) < min_size:
        raise ValueError(f"too small ({len(data)} bytes)")
    with open(dest, "wb") as f:
        f.write(data)
    return len(data)


def save(filename):
    dest = os.path.join(OUT, filename)

    path = TMDB_W780.get(filename)
    if path:
        try:
            size = download(f"https://image.tmdb.org/t/p/w780/{path}", dest)
            print(f"OK {filename} ({size}) tmdb-w780")
            return
        except Exception as exc:
            print(f"tmdb fail {filename}: {exc}")

    url = BH_DIRECT.get(filename)
    if url:
        try:
            size = download(url, dest)
            print(f"OK {filename} ({size}) bh")
            return
        except Exception as exc:
            print(f"bh fail {filename}: {exc}")

    print(f"MISS {filename}")


if __name__ == "__main__":
    for name in [
        "hai-jawani.jpg",
        "peddi.jpg",
        "heman.jpg",
        "bandar.jpg",
        "pati-patni-aur-woh.jpg",
        "krishnavataram.jpg",
        "chand-mera-dil.jpg",
        "bhoot-bangla.jpg",
        "obsession.jpg",
        "bts-arirang.jpg",
        "mayaru-bhauji-2.jpg",
        "dilwala.jpg",
    ]:
        save(name)
