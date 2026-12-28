"""Erzeugt einen Sprecher-Take nach voices/<profil>.json. Verbraucht ElevenLabs-Guthaben.

python3 scripts/voice.py voices/erzaehler-doku.json episodes/<folge>/narration/spoken.txt episodes/<folge>/narration/take
Der Schluessel kommt aus der Umgebung (ELEVENLABS_API_KEY) oder lokal vom Netzwerk-Proxy.
"""
import base64
import json
import os
from pathlib import Path
import sys
import urllib.request


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None  # xi-api-key nie an ein Redirect-Ziel weiterreichen


def generate(v, text, out):
    if 'adam' in v['name'].lower():
        raise SystemExit('Adam ist fuer dieses Projekt ausgeschlossen.')
    key = os.environ.get('ELEVENLABS_API_KEY')
    if not key and os.environ.get('GITHUB_ACTIONS'):
        raise SystemExit('ELEVENLABS_API_KEY fehlt.')
    body = dict(text=text.strip(), model_id=v['model_id'], voice_settings=v['voice_settings'], seed=v['seed'])
    headers = {'Content-Type': 'application/json', 'User-Agent': 'redline-studio'}
    if key:
        headers['xi-api-key'] = key
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice_id']}/with-timestamps?output_format={v['output_format']}"
    try:
        request = urllib.request.Request(url, json.dumps(body).encode(), headers)
        with urllib.request.build_opener(NoRedirect).open(request, timeout=120) as response:
            data = json.load(response)
        audio = base64.b64decode(data['audio_base64'], validate=True)
        al = data['alignment']
        alignment = json.dumps({k: al[k] for k in ('characters', 'character_start_times_seconds',
                                                   'character_end_times_seconds')}, ensure_ascii=False)
        if key and (key in alignment or key.encode() in audio):
            raise ValueError
    except Exception:
        # Keine Header, Antworttexte oder Tracebacks mit Zugangsdaten protokollieren.
        raise SystemExit('ElevenLabs-Anfrage fehlgeschlagen. Vor erneutem Start Verbrauch prüfen.') from None
    Path(str(out) + '.mp3').write_bytes(audio)
    Path(out).with_name('alignment.json').write_text(alignment)
    print('Take gespeichert. Danach Satzgrenzen in narration.json pruefen.')


def main(profile, text, out):
    generate(json.loads(Path(profile).read_text()), Path(text).read_text(), out)


if __name__ == '__main__':
    main(*sys.argv[1:4])
