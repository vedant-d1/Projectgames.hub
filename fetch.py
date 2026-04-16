import re
import json
import urllib.request
import time

filepath = r"d:\css\games.js"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

lines = content.split('\n')
in_gameinfo = False

# Generic gaming placeholders for non-steam games
placeholders = '["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"]'

for i in range(len(lines)):
    line = lines[i]
    if 'const gameInfo = {' in line:
        in_gameinfo = True
        continue
    if in_gameinfo and '};' in line:
        in_gameinfo = False
        break
        
    if in_gameinfo and 'genre:' in line:
        if 'screenshots:' in line:
            continue
            
        m = re.search(r'https://store\.steampowered\.com/app/(\d+)', line)
        screens_str = ""
        if m:
            appid = m.group(1)
            print(f"Fetching {appid}...")
            url = f"https://store.steampowered.com/api/appdetails?appids={appid}"
            try:
                req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req) as response:
                    data = json.loads(response.read().decode('utf-8'))
                    if str(appid) in data and data[str(appid)]['success']:
                        screens = data[str(appid)]['data'].get('screenshots', [])
                        urls = [s['path_full'] for s in screens[:3]]
                        if urls:
                            screens_str = f'screenshots: {json.dumps(urls)}, '
                            lines[i] = re.sub(r'platforms:', screens_str + 'platforms:', line)
                        else:
                            # no screenshots found on steam page
                            lines[i] = re.sub(r'platforms:', f'screenshots: {placeholders}, platforms:', line)
                    else:
                        lines[i] = re.sub(r'platforms:', f'screenshots: {placeholders}, platforms:', line)
            except Exception as e:
                print(f"Error for {appid}: {e}")
                lines[i] = re.sub(r'platforms:', f'screenshots: {placeholders}, platforms:', line)
            time.sleep(1.2)
        else:
            # For games without a steam link (Valorant, etc)
            print("No steam link for game on line", i)
            lines[i] = re.sub(r'platforms:', f'screenshots: {placeholders}, platforms:', line)

with open(filepath, "w", encoding="utf-8") as f:
    f.write('\n'.join(lines))
    
print("Done processing games.js!")
