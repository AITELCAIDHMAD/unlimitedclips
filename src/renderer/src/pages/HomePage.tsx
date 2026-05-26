import { UploadVideo } from '@/components/UploadVideo'
import { PreviewVideo } from '@renderer/components/PreviewVideo'
import { useState } from 'react'

interface HomePageProps { }

function HomePage(_props: HomePageProps): React.JSX.Element {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const handleVideoSelect = (path: string): void => {
    setSelectedVideo(path)
    console.log('Video selected:', path)
  }

  return (
    <div className="space-y-[24px]">
      <div>
        <h2 className="text-[20px] font-semibold mb-[8px]">Upload Video</h2>
        <p className="text-[14px] text-muted-foreground">
          Choose a video file from your computer or provide a URL to get started.
        </p>
      </div>

      <UploadVideo onVideoSelect={handleVideoSelect} />

      {selectedVideo && (
        <div className="rounded-lg border border-border bg-muted/50 p-[16px]">
          <h3 className="text-[14px] font-semibold mb-[8px]">Selected Video</h3>
          <p className="text-[13px] text-muted-foreground break-all">{selectedVideo}</p>
        </div>
      )}



      <PreviewVideo videoClips={selectedVideo ? [selectedVideo] : []} />
    </div>
  )
}

export default HomePage
