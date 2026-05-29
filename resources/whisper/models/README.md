# Whisper Models

This folder should contain the Whisper model files required for transcription.

## Required Model

Place the Whisper model file in this directory:
- `ggml-base.bin` (recommended, ~142 MB)

## Download Models

You can download pre-trained Whisper models from:
https://huggingface.co/ggerganov/whisper.cpp/tree/main

### Available Models:
- `ggml-tiny.bin` (~75 MB) - Fastest, less accurate
- `ggml-base.bin` (~142 MB) - Good balance (recommended)
- `ggml-small.bin` (~466 MB) - Better accuracy
- `ggml-medium.bin` (~1.5 GB) - High accuracy
- `ggml-large.bin` (~3 GB) - Best accuracy

## Installation

1. Download your preferred model (base is recommended)
2. Place it in this directory: `resources/whisper/models/`
3. Ensure the file is named correctly (e.g., `ggml-base.bin`)

## Usage

The transcription system will automatically use the model specified in `Transcript.ts`.
