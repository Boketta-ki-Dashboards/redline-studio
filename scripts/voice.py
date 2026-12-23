"""Erzeugt einen Sprecher-Take nach voices/<profil>.json. Verbraucht ElevenLabs-Guthaben.

python3 scripts/voice.py voices/erzaehler-doku.json episodes/<folge>/narration/spoken.txt episodes/<folge>/narration/take
Der Schluessel kommt aus der Umgebung (ELEVENLABS_API_KEY) oder wird vom Netzwerk-Proxy ergaenzt. Niemals einchecken.
"""
import base64, json, os, pathlib, sys, urllib.request
def main(profile, text, out):
    v = json.loads(pathlib.Path(profile).read_text())
    if 'adam' in v['name'].lower(): raise SystemExit('Adam ist fuer dieses Projekt ausgeschlossen.')
    body = dict(text=pathlib.Path(text).read_text().strip(), model_id=v['model_id'], voice_settings=v['voice_settings'], seed=v['seed'])
    h = {'Content-Type': 'application/json', 'User-Agent': 'redline-studio'}
    if os.environ.get('ELEVENLABS_API_KEY'): h['xi-api-key'] = os.environ['ELEVENLABS_API_KEY']
    r = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format={v['output_format']}", json.dumps(body).encode(), h)
    d = json.loads(urllib.request.urlopen(r, timeout=120).read())
    pathlib.Path(out + '.mp3').write_bytes(base64.b64decode(d['audio_base64'])); pathlib.Path(out).with_name('alignment.json').write_text(json.dumps(d['alignment'], ensure_ascii=False))
    print('Take gespeichert. Danach Satzgrenzen in narration.json pruefen.')
if __name__ == '__main__': main(*sys.argv[1:4])
