# UnlimitedClips - Video Clipping Tool Setup

## Overview
This Electron application allows you to create random video clips from a source video (local file or URL).

## Features
- ✂️ Create 5 random clips from any video
- 📁 Support for local files and URL downloads  
- ⚙️ Configurable clip count (1-20) and duration (1-60 seconds)
- 📊 Real-time progress tracking
- 🎨 Modern UI with dark mode support
- 📂 Quick access to output folders

## Setup Instructions

### 1. Clean Install Dependencies
```bash
cd /Users/Shared/Final_ideas/unlimitedClips
rm -rf node_modules package-lock.json
npm install
```

### 2. Verify Dependencies Installed
Check that all required packages are present:
- fluent-ffmpeg
- @ffmpeg-installer/ffmpeg
- axios
- antd
- react-hook-form
- zod
- react-tooltip

### 3. Run Development Server
```bash
npm run dev
```

## Troubleshooting

### Issue: "Cannot read properties of undefined (reading 'isPackaged')"
This is an Electron module loading issue. Try:
1. Delete `out/` folder: `rm -rf out`
2. Clear Vite cache: `rm -rf node_modules/.vite`
3. Rebuild: `npm run dev`

### Issue: "electron-vite: command not found"
node_modules is corrupted. Reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Alternative: Build and Run
If development mode fails, try building:
```bash
npm run build
npm start
```

## Usage

1. **Select Input Method**:
   - Click "Local File" to select a video from your computer
   - Click "URL" to download from a web link

2. **Configure Settings**:
   - Set number of clips (1-20)
   - Set clip duration in seconds (1-60)

3. **Process Video**:
   - Click "Create Clips"
   - Monitor real-time progress
   - Clips are saved to: `~/Library/Application Support/unlimitedclips/clips/session_[timestamp]/`

4. **Access Clips**:
   - Click the folder icon next to any clip to open its location

## File Structure

```
src/
├── main/
│   ├── index.ts          # Main process entry point
│   └── videoProcessor.ts # FFmpeg video processing logic
├── preload/
│   ├── index.ts          # Preload script (IPC bridge)
│   └── index.d.ts        # TypeScript definitions
└── renderer/
    └── src/
        ├── App.tsx                    # Main app component
        └── components/
            └── VideoClipper.tsx       # Video clipper UI
```

## Technical Details

- **Main Process**: Handles video processing using FFmpeg
- **Renderer Process**: React-based UI with Tailwind CSS
- **IPC Communication**: Secure bridge between main and renderer processes
- **Video Processing**: Uses fluent-ffmpeg wrapper around FFmpeg
- **Progress Updates**: Real-time events via IPC

## Output Location

Clips are saved to:
- macOS: `~/Library/Application Support/unlimitedclips/clips/`
- Windows: `%APPDATA%/unlimitedclips/clips/`  
- Linux: `~/.config/unlimitedclips/clips/`

Each processing session creates a new subfolder with timestamp.
