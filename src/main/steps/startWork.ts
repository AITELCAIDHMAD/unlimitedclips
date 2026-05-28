// register ipc handler
import { ipcMain } from 'electron'
import { getAudios } from './audio'
import { copyFileToAppStorage } from './copyVideo'
import { generateRandomClips } from './cut'
import { reframeClips } from './reframe'
import { generateSubtitles } from './subTitle'
import { transcribeClips } from './Transcript'

export function setupStartWorkHandler(): void {
  ipcMain.handle('start-work', async (_, sourcePath: string) => {
    return await startWork(sourcePath)
  })
}

export async function startWork(sourcePath: string): Promise<string> {
  console.log('startWork has been started')

  // step 1: copy video to app storage
  const { videoPath, projectFolderPath } = copyFileToAppStorage(sourcePath)

  // step 2: cut video into random clips224
  const clipsFolder = await generateRandomClips(videoPath, projectFolderPath, 2, 5)

  // step 3: reframing clips
  const reframedClipsFolder = await reframeClips(clipsFolder)

  // step 4: Get audios.
  const audios = await getAudios(reframedClipsFolder)

  // step 5: Transcribe clips.
  const transcribedClips = await transcribeClips(audios)

  // step 5: Generate subtitles
  const subtitles = await generateSubtitles(transcribedClips)

  return subtitles
}
