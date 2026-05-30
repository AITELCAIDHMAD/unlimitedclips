// register ipc handler
import { ipcMain } from 'electron'
import { getAudios } from './audio'
import { generateCaptions } from './caption'
import { copyFileToAppStorage } from './copyVideo'
import { generateRandomClips } from './cut'
import { downloadVideoFromUrl } from './download'
import { reframeClips } from './reframe'
import { transcribeClips } from './Transcript'

export function setupStartWorkHandler(): void {
  ipcMain.handle('start-work', async (_, sourcePath: string, from: 'url' | 'file') => {
    return await startWork(sourcePath, from)
  })
}

export async function startWork(sourcePath: string, from: 'url' | 'file'): Promise<string> {
  const startTime = Date.now()
  console.log('startWork has been started')

  // step 0: download video from url

  let videoSourcePath: string | null = sourcePath

  if (from === 'url') {
    const downloadVideo = await downloadVideoFromUrl(sourcePath)
    if (downloadVideo) {
      videoSourcePath = downloadVideo
    }
  }

  // step 1: copy video to app storage
  const { videoPath, projectFolderPath } = copyFileToAppStorage(videoSourcePath)

  const copyVideoTime = Date.now()
  console.log(`Copy video time: ${copyVideoTime - startTime}ms`)

  // step 2: cut video into random clips224
  const clipsFolder = await generateRandomClips(videoPath, projectFolderPath, 1, 30)

  const generateRandomClipsTime = Date.now()
  console.log(`Generate random clips time: ${generateRandomClipsTime - copyVideoTime}ms`)

  // step 3: reframing clips
  const reframedClipsFolder = await reframeClips(clipsFolder)

  const reframeClipsTime = Date.now()
  console.log(`Reframe clips time: ${reframeClipsTime - generateRandomClipsTime}ms`)

  // step 4: Get audios.
  const audios = await getAudios(clipsFolder)

  const getAudiosTime = Date.now()
  console.log(`Get audios time: ${getAudiosTime - reframeClipsTime}ms`)

  // step 5: Transcribe clips.
  const transcribedClips = await transcribeClips(audios)

  const transcribeClipsTime = Date.now()
  console.log(`Transcribe clips time: ${transcribeClipsTime - getAudiosTime}ms`)

  // step 5: Generate subtitles
  const subtitles = await generateCaptions(transcribedClips, reframedClipsFolder)

  const generateCaptionsTime = Date.now()
  console.log(`Generate captions time: ${generateCaptionsTime - transcribeClipsTime}ms`)

  console.log(`Total time: ${generateCaptionsTime - startTime}ms`)

  return subtitles
}
