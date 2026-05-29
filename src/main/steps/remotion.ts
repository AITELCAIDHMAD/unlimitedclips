import { exec } from 'child_process'
import path from 'path'

export function renderVideo(captions: any[]) {
  const remotionPath = path.join(__dirname, '../remotion')

  const props = JSON.stringify({ captions })

  const cmd = `npx remotion render ${remotionPath}/src/Root.tsx Video out.mp4 --props='${props}'`

  return new Promise((resolve, reject) => {
    exec(cmd, (err, stdout, stderr) => {
      if (err) return reject(err)
      resolve(stdout)
    })
  })
}
