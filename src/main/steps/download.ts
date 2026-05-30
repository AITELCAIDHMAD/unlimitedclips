import { spawn } from 'child_process'
import { app } from 'electron'
import fs from 'fs'
import os from 'os'
import path from 'path'

function getYtDlpPath() {
  if (os.platform() === 'win32') {
    return path.join(__dirname, '../../resources/yt/window.exe')
  }

  if (os.platform() === 'darwin') {
    return path.join(__dirname, '../../resources/yt/mac')
  }

  throw new Error('Unsupported platform')
}

export async function downloadVideoFromUrl(url: string): Promise<string | null> {
  const ytDlp = getYtDlpPath()
  const outputDir = path.join(app.getPath('userData'), 'downloads')

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  const child = spawn(ytDlp, [url, '-o', path.join(outputDir, '%(title)s.%(ext)s')])

  child.stdout.on('data', (data) => {
    console.log(data.toString())
  })

  child.stderr.on('data', (data) => {
    console.log(data.toString())
  })

  child.on('close', (code) => {
    console.log('Finished:', code)
  })

  return path.join(outputDir, '%(title)s.%(ext)s')
}
