import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'
import fs from 'fs/promises'
import os from 'os'
import path from 'path'

export function getChromePath(): string | undefined {
  const platform = os.platform()

  if (platform === 'darwin') {
    return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  } else if (platform === 'win32') {
    return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  }

  return undefined
}

export async function generateCaptions(
  transcriptsFolder: string,
  clipsFolder: string
): Promise<string> {
  console.log('generateCaptions has been started')

  const outputFolder = path.join(clipsFolder, '..', 'captioned')

  await fs.mkdir(outputFolder, { recursive: true })

  const currentDir = process.cwd()

  // Create public/temp-clips folder for Remotion to access videos
  const publicDir = path.join(currentDir, 'public', 'temp-clips')
  await fs.mkdir(publicDir, { recursive: true })

  const files = await fs.readdir(transcriptsFolder)
  const jsonFiles = files.filter((f) => f.endsWith('.json'))

  // Copy all videos to public folder first
  for (const file of jsonFiles) {
    const base = path.basename(file, '.json')
    const videoPath = path.join(clipsFolder, `${base}.mp4`)
    const publicVideoPath = path.join(publicDir, `${base}.mp4`)

    // Ensure video exists
    const stat = await fs.stat(videoPath)
    if (!stat.isFile()) {
      throw new Error(`Video file does not exist: ${videoPath}`)
    }

    // Copy video to public folder
    await fs.copyFile(videoPath, publicVideoPath)
    console.log(`Copied ${base}.mp4 to public/temp-clips/`)
  }

  const entry = path.resolve(currentDir, 'src/remotion/index.ts')

  console.log('Bundling Remotion project from:', entry)

  const bundleLocation = await bundle({
    entryPoint: entry,
    publicDir: path.join(currentDir, 'public'),
    onProgress: (progress) => {
      console.log(`Bundling progress: ${Math.round(progress * 100)}%`)
    }
  })

  console.log('Bundle created at:', bundleLocation)

  // Now render each video with captions
  for (const file of jsonFiles) {
    const base = path.basename(file, '.json')

    console.log('base', base)

    const transcriptPath = path.join(transcriptsFolder, file)
    const outputPath = path.join(outputFolder, `${base}.mp4`)

    // Read captions
    const captions = JSON.parse(await fs.readFile(transcriptPath, 'utf-8'))

    const inputProps = {
      videoSrc: `temp-clips/${base}.mp4`,
      captions
    }

    const chromePath = getChromePath()

    // Select composition
    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: 'CaptionVideo',
      inputProps,
      timeoutInMilliseconds: 120000,
      browserExecutable: chromePath
    })

    console.log('Composition selected, calculating duration...')
    console.log(`Duration: ${composition.durationInFrames} frames at ${composition.fps} fps`)
    console.log('Starting video render...')

    // Render final video
    await renderMedia({
      composition,
      serveUrl: bundleLocation,

      codec: 'h264',
      audioCodec: 'aac',

      outputLocation: outputPath,

      inputProps,

      timeoutInMilliseconds: 120000,

      browserExecutable: chromePath,

      onBrowserLog: (log) => {
        console.log('[Browser]', log.text)
      },

      onProgress: (progress) => {
        console.log(`Rendering progress: ${Math.round(progress.progress * 100)}%`)
      }
    })

    console.log(`✅ Rendered: ${outputPath}`)
  }

  // Clean up temporary files in public/temp-clips
  try {
    await fs.rm(publicDir, { recursive: true, force: true })
    console.log('Cleaned up temporary files')
  } catch (error) {
    console.warn('Failed to clean up temporary files:', error)
  }

  console.log('generateCaptions has been finished')

  return outputFolder
}
