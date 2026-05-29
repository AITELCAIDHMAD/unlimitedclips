import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'
import fs from 'fs/promises'
import os from 'os'
import path from 'path'

function getChromePath(): string | undefined {
  const platform = os.platform()

  if (platform === 'darwin') {
    return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  } else if (platform === 'win32') {
    return 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  }

  // For Linux or other platforms, return undefined to let Remotion use its default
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

  const entry = path.resolve(currentDir, 'src/remotion/index.ts')
  console.log('Bundling Remotion project from:', entry)

  const bundleLocation = await bundle({
    entryPoint: entry,
    onProgress: (progress) => {
      console.log(`Bundling progress: ${Math.round(progress * 100)}%`)
    }
  })

  console.log('Bundle created at:', bundleLocation)

  const files = await fs.readdir(transcriptsFolder)

  const jsonFiles = files.filter((f) => f.endsWith('.json'))

  for (const file of jsonFiles) {
    const base = path.basename(file, '.json')

    const transcriptPath = path.join(transcriptsFolder, file)
    const videoPath = path.join(clipsFolder, `${base}.mp4`)
    const outputPath = path.join(outputFolder, `${base}.mp4`)

    // Read the already transformed captions
    const captions = JSON.parse(await fs.readFile(transcriptPath, 'utf-8'))

    const composition = await selectComposition({
      serveUrl: bundleLocation,
      id: 'CaptionVideo',
      inputProps: {
        videoSrc: videoPath,
        captions
      },
      browserExecutable: getChromePath(),
      timeoutInMilliseconds: 30000
    })

    console.log('finished composition')

    await renderMedia({
      composition,
      serveUrl: bundleLocation,
      codec: 'h264',
      outputLocation: outputPath,
      inputProps: {
        videoSrc: videoPath,
        captions
      },
      browserExecutable: getChromePath(),
      timeoutInMilliseconds: 30000,
      onBrowserLog: (log) => {
        console.log('[Browser]', log.text)
      }
    })

    console.log(`✅ Rendered: ${outputPath}`)
  }

  console.log('generateCaptions has been finished')

  return outputFolder
}
