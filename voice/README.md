# egyptian-care-voice

روبوت مرافق لمريض أثناء العلاج، بيتكلم بالعامية المصرية. مجاني ومفتوح المصدر بالكامل.
A free, open-source Egyptian Arabic TTS companion robot (scripts -> safety check -> speech).

## Quick start

```bash
pip install -r requirements.txt
python -m pytest -q                      # 288 passed, 1 skipped; no model download needed
python main.py speak --phase before_session --mood anxious --patient examples/patient.json
python app.py                            # web UI: http://127.0.0.1:7860
```

## تشجيع نهاية اللعبة

الصوت الافتراضي هو `Yasmin`، والنبرة دافئة ومشجعة وسريعة متزنة.
يمكن طلب وحدة تشجيع عشوائية من واجهة Gradio API باسم `game_completion`:

```text
POST /gradio_api/call/game_completion
```

الجسم: `{"name":"اسم اللاعب","gender":"male"}`. النوع يقبل `male` أو `female`.
النتيجة JSON عشوائية من
`data/game_completion_messages.json`، وتشمل النص والصوت والنبرة والسرعة.
بعد الطلب يتم توليد ملف MP3 فعلي داخل `outputs/ui/` بصوت Yasmin، ويرجع
الرد مساري ملف الصوت وملف timestamps مع البيانات العشوائية.

كل request يولد رسالة صوتية واحدة فقط. عند انتهاء لعبة أو مناسبة جديدة،
أرسل request جديد؛ النظام يتجنب تكرار الجملة نفسها مباشرة، فيختار جملة أخرى
من الملف. النتيجة الجاهزة للربط تحتوي مساري ملف الصوت وتوقيتاته:

```json
{
  "text": "نص التشجيع المختار",
  "voice": "Yasmin",
  "tone": "دافئ ومشجع",
  "style": "واضح ومتزن، بحماس لطيف من غير مبالغة",
  "speed": 0.98,
  "pause_after_ms": 450,
  "audio_path": "outputs/ui/game_completion_xxxxxxxx.mp3",
  "timestamps_path": "outputs/ui/game_completion_xxxxxxxx.timestamps.json",
  "duration_ms": 4250
}
```

مثال Integration:

```python
from gradio_client import Client

client = Client("http://127.0.0.1:7860")
completion = client.predict(name="محمد", gender="male", api_name="/game_completion")

# completion["audio_path"] يشير إلى صوت الرسالة الواحدة الخاصة بهذا الطلب
print(completion)
```

## Real voice (VoiceTut-TTS, default engine)

1. Install PyTorch for your machine (https://pytorch.org).
2. `pip install -r requirements-engines.txt` (OmniVoice from GitHub + voicetut-tts).
3. `python main.py voices --engine voicetut`
4. `python main.py generate examples/milestone.json --out outputs/milestone.mp3`

Model weights download from HuggingFace on first use. CPU works but is slow.
For an NVIDIA Quadro P2000 (Pascal, sm_61), use matching PyTorch and torchaudio CUDA 12.6 builds; the tested pair is `2.7.1+cu126`. Newer CUDA 12.8 PyTorch wheels may omit sm_61. The adapter automatically selects CUDA when `torch.cuda.is_available()` is true.
Verify this GPU setup on Windows with: `powershell.exe -NoProfile -ExecutionPolicy Bypass -File setup_gpu.ps1`.
MP3 export needs ffmpeg (Linux: `sudo apt install ffmpeg`; Windows: put `ffmpeg.exe` in the project root or on PATH).

## Commands

| Command | What it does |
|---|---|
| `python main.py validate FILE` | Validate a script (Arabic error messages) |
| `python main.py speak --phase P [--mood M] [--patient FILE]` | Build a script from the phrase library |
| `python main.py generate FILE [--engine E] [--out OUT.mp3]` | Script -> audio + `OUT.timestamps.json` |
| `python main.py voices [--engine E]` | List voices |
| `python app.py` | Gradio web UI (4 tabs, RTL) |

Phases: morning_checkin, before_session, during_session, after_session, bad_day, milestone, night.
Moods: good, tired, anxious, sad, pain (pain triggers escalation: fixed calming line + alert in `logs/alerts.log`).

## Safety

Every script passes `core/safety.py` before any audio is made: no medical advice or medication talk, no guaranteed-cure promises, no toxic positivity in comfort messages, sentences of 1 to 15 words. Rules live in `data/blocked_phrases.json`. **Have a clinician review the blocked list and a native speaker review `data/phrases.json` before real patient use.**

## Layout

`core/` (schema, personalize, safety, selector, preprocess, pipeline, audio, cache), `engines/` (voicetut, cairo, mock, optional adapters), `data/`, `examples/`, `tests/`, `app.py`, `main.py`. Full details in Arabic: `project_exolanition.md`. Project state for contributors: `HANDOFF.md`.
