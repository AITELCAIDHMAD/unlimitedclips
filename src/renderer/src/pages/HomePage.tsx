import { UploadVideo } from '@/components/UploadVideo'
import { PreviewVideo } from '@renderer/components/PreviewVideo'
import { useAppStore } from '@renderer/context/zustend'
import { useState } from 'react'

interface HomePageProps { }

function HomePage(_props: HomePageProps): React.JSX.Element {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const workStarted = useAppStore((state) => state.workStarted)
  const setWorkStarted = useAppStore((state) => state.setWorkStarted)


  const [clipsFolder, setClipsFolder] = useState<string | null>("/Users/hmad/Library/Application Support/unlimitedclips/projects/2026-05-30T11-21-29-169Z_alex.mp4/captioned")

  const handleVideoSelect = (path: string): void => {
    setSelectedVideo(path);
    setWorkStarted(true)
    console.log('Video selected:', path)
  }

  const handleStartProcess = (): void => {
    setWorkStarted(true)
    console.log('Start process')
  }



  return (
    <div className="space-y-[24px]">
      <div>
        <h2 className="text-[20px] font-semibold mb-[8px]">Generate New Clips</h2>
        <p className="text-[14px] text-muted-foreground">
          Choose a video file from your computer or provide a URL to get started.
        </p>
      </div>



      <UploadVideo onWorkFinished={setClipsFolder} />

      <div className="border-t border-border"></div>
      <PreviewVideo clipsFolder={clipsFolder || ''} />
    </div>
  )
}

export default HomePage
