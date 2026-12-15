"""Gradio app for generating one game-completion encouragement message."""
from __future__ import annotations

import json
import random
from pathlib import Path
from typing import Any

from core.pipeline import run_pipeline
from core.placeholders import resolve_placeholders
from core.selector import load_config, resolve_path
from engines import get_engine

UI_OUTPUT_DIR = Path("outputs") / "ui"
GAME_COMPLETION_MESSAGES_PATH = Path("data") / "game_completion_messages.json"
_LAST_COMPLETION_TEMPLATE: str | None = None


def generate_completion_message(name: str = "", gender: str = "male") -> dict[str, Any]:
    """Choose one post-game message and return its text and voice settings."""
    config = load_config()
    messages_path = resolve_path(GAME_COMPLETION_MESSAGES_PATH)
    data = json.loads(messages_path.read_text(encoding="utf-8"))
    messages = data.get("messages", [])
    if not messages:
        raise ValueError(f"No game-completion messages found in {messages_path}.")

    display_name = (name or "").strip() or "محمد"
    global _LAST_COMPLETION_TEMPLATE
    choices = [message for message in messages if message != _LAST_COMPLETION_TEMPLATE]
    template = random.choice(choices or messages)
    _LAST_COMPLETION_TEMPLATE = template

    voice_settings = config.get("voicetut", {})
    style_settings = voice_settings.get("style", {})
    return {
        "text": resolve_placeholders(template, display_name, gender),
        "voice": voice_settings.get("default_voice", "Yasmin"),
        "tone": style_settings.get("tone", "دافئ ومشجع"),
        "style": data.get("style", "واضح ومتزن، بحماس لطيف"),
        "speed": style_settings.get("pace", 0.98),
        "pause_after_ms": style_settings.get("pause_after_ms", 450),
    }


def generate_completion_audio(
    name: str = "",
    gender: str = "male",
    engine_name: str = "voicetut",
    out_dir: Path | str | None = None,
) -> dict[str, Any]:
    """Generate one completion message and its audio for an API request."""
    message = generate_completion_message(name, gender)
    config = load_config()
    engine = get_engine(engine_name or config.get("default_engine", "voicetut"), config)
    player_name = (name or "").strip() or "محمد"
    voice = message["voice"]
    script = {
        "patient": {"name": player_name, "gender": gender, "preferred_voice": voice},
        "phase": "milestone",
        "output_format": "mp3",
        "messages": [{
            "category": "encouragement",
            "segments": [{
                "part": "core",
                "text": message["text"],
                "speed": message["speed"],
                "emotion": "happy",
                "pause_after_ms": message["pause_after_ms"],
                "voice": voice,
            }],
        }],
    }

    output_dir = Path(out_dir) if out_dir else resolve_path(UI_OUTPUT_DIR)
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / f"game_completion_{random.randrange(10**8):08d}.mp3"
    result = run_pipeline(script, engine, output_path, config=config)
    return {
        **message,
        "audio_path": str(result.audio_path),
        "timestamps_path": str(result.timestamps_path),
        "duration_ms": result.duration_ms,
    }


RTL_CSS = ".gradio-container, .gradio-container * {direction: rtl; text-align: right;}"
RTL_HEAD = "<script>document.documentElement.dir='rtl';document.documentElement.lang='ar';</script>"


def build_app():
    """Build the single-screen game-completion UI and API."""
    import inspect

    import gradio as gr

    blocks_kwargs: dict[str, Any] = {"title": "تشجيع نهاية اللعبة"}
    launch_kwargs: dict[str, Any] = {}
    target = blocks_kwargs if "css" in inspect.signature(gr.Blocks.__init__).parameters else launch_kwargs
    target.update(css=RTL_CSS, head=RTL_HEAD)

    with gr.Blocks(**blocks_kwargs) as demo:
        gr.Markdown("# تشجيع نهاية اللعبة")
        player_name = gr.Textbox(label="اسم اللاعب", value="عبدالرحمن")
        player_gender = gr.Radio(
            [("ذكر", "male"), ("أنثى", "female")], value="male", label="النوع"
        )
        generate_button = gr.Button("ولّد رسالة نهاية اللعبة", variant="primary")
        result = gr.JSON(label="الرسالة والصوت")
        generate_button.click(
            generate_completion_audio,
            [player_name, player_gender],
            result,
            api_name="game_completion",
        )
    return demo, launch_kwargs


def main() -> None:
    demo, launch_kwargs = build_app()
    demo.launch(server_name="127.0.0.1", server_port=7860, **launch_kwargs)


if __name__ == "__main__":
    main()
