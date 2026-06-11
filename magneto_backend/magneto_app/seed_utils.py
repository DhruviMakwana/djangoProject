import os
import shutil
import urllib.request
from django.conf import settings

def get_or_create_file(source_value, category, default_filename):
    """
    Takes a seed value (which could be a raw SVG string, a relative frontend public path, or a URL)
    and returns a relative path to a saved file under MEDIA_ROOT/uploads/
    """
    if not source_value:
        return None
        
    # Create target directory
    target_dir = os.path.join(settings.MEDIA_ROOT, 'uploads', category)
    os.makedirs(target_dir, exist_ok=True)
    
    # Clean default_filename
    default_filename = "".join(c for c in default_filename if c.isalnum() or c in ('_', '-')).rstrip()
    
    # 1. If it's raw SVG code
    if source_value.strip().startswith('<svg'):
        filename = f"{default_filename}.svg"
        target_path = os.path.join(target_dir, filename)
        with open(target_path, 'w', encoding='utf-8') as f:
            f.write(source_value)
        return f"uploads/{category}/{filename}"
        
    # 2. If it's a relative path in public folder (e.g. /images/... or /logo.png)
    if source_value.startswith('/'):
        # Frontend path (handles both upper/lowercase paths on Windows/Linux)
        frontend_public = os.path.abspath(os.path.join(settings.BASE_DIR, '..', 'Frontend', 'public'))
        if not os.path.exists(frontend_public):
            frontend_public = os.path.abspath(os.path.join(settings.BASE_DIR, '..', 'frontend', 'public'))
            
        source_path = os.path.abspath(os.path.join(frontend_public, source_value.lstrip('/')))
        
        filename = os.path.basename(source_value)
        target_path = os.path.join(target_dir, filename)
        
        if os.path.exists(target_path):
            return f"uploads/{category}/{filename}"

        if os.path.exists(source_path):
            try:
                shutil.copy2(source_path, target_path)
            except OSError:
                if os.path.exists(target_path):
                    return f"uploads/{category}/{filename}"
                raise
            return f"uploads/{category}/{filename}"

        # Reuse an existing media copy (e.g. PPT slides already seeded under another category)
        media_root = settings.MEDIA_ROOT
        for root, _dirs, files in os.walk(os.path.join(media_root, "uploads")):
            if filename in files:
                existing = os.path.join(root, filename)
                if os.path.abspath(existing) == os.path.abspath(target_path):
                    return f"uploads/{category}/{filename}"
                try:
                    shutil.copy2(existing, target_path)
                except OSError:
                    if os.path.exists(target_path):
                        return f"uploads/{category}/{filename}"
                    raise
                return f"uploads/{category}/{filename}"

        print(
            f"  [seed] Missing public asset: {source_value} "
            f"(commit Frontend/public or run extract_ppt_assets.py)"
        )
        return None
            
    # 3. If it's an external URL
    if source_value.startswith('http://') or source_value.startswith('https://'):
        filename = source_value.split('/')[-1].split('?')[0]
        if not filename or '.' not in filename:
            filename = f"{default_filename}.jpg"
        target_path = os.path.join(target_dir, filename)
        try:
            req = urllib.request.Request(
                source_value, 
                headers={'User-Agent': 'Mozilla/5.0'}
            )
            with urllib.request.urlopen(req, timeout=10) as response, open(target_path, 'wb') as out_file:
                out_file.write(response.read())
            return f"uploads/{category}/{filename}"
        except Exception as e:
            # Fallback to just saving the URL string
            print(f"Failed to download {source_value}: {e}")
            return source_value
            
    return source_value
