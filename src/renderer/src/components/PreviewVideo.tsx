import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select } from '@/components/ui/select'
import { useAppStore } from '@renderer/context/zustend'
import { getVideoUrl } from '@renderer/utils'
import { Download, Loader2 } from 'lucide-react'
import { useState } from 'react'



type Platform = 'tiktok' | 'instagram' | 'youtube'

const platformOptions = [
  { value: 'tiktok', label: 'TikTok' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube Shorts' }
]

// Platform-specific dimensions for iPhone frame content
const platformStyles: Record<Platform, { aspectRatio: string; name: string }> = {
  tiktok: { aspectRatio: '9/16', name: 'TikTok' },
  instagram: { aspectRatio: '9/16', name: 'Instagram Reels' },
  youtube: { aspectRatio: '9/16', name: 'YouTube Shorts' }
}

export function PreviewVideo({ clipsFolder }: { clipsFolder: string }): React.JSX.Element {
  const [platform, setPlatform] = useState<Platform>('tiktok')
  const [selectedClip, setSelectedClip] = useState<{ src: string | null; index: number } | null>(null)
  const [isDownloadingAll, setIsDownloadingAll] = useState(false)

  // Generate video clips paths (clip_1.mp4 to clip_5.mp4) in the folder, do not use fs
  const videoClips = Array.from({ length: 5 }, (_, i) => `${clipsFolder}/clip_${i + 1}.mp4`)


  // Show 5 frames, use placeholders if fewer clips
  const frames = Array.from({ length: 5 }, (_, i) => videoClips[i] || null)

  // Count available clips
  const availableClips = videoClips.filter(clip => clip).length

  const handleFrameClick = (videoSrc: string | null, index: number): void => {
    setSelectedClip({ src: videoSrc, index })
  }

  const handleDownload = async (): Promise<void> => {
    if (!selectedClip || !selectedClip.src) return

    try {
      // Check if it's a local file path or URL
      if (selectedClip.src.startsWith('http://') || selectedClip.src.startsWith('https://')) {
        // For URLs, download via fetch
        const response = await fetch(selectedClip.src)
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `clip-${selectedClip.index}.mp4`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      } else {
        // For local file paths, use Electron's API
        await window.electron.ipcRenderer.invoke('download:video', {
          sourcePath: selectedClip.src,
          filename: `clip-${selectedClip.index}.mp4`
        })
      }
    } catch (error) {
      console.error('Error downloading video:', error)
    }
  }

  const handleDownloadAll = async (): Promise<void> => {
    if (videoClips.length === 0) return

    try {
      setIsDownloadingAll(true)
      await window.electron.ipcRenderer.invoke('download:allVideos', {
        clips: videoClips
      })
    } catch (error) {
      console.error('Error downloading all videos:', error)
    } finally {
      setIsDownloadingAll(false)
    }
  }

  return (
    <div className="space-y-[24px]">
      {/* Platform Selector */}
      <div className="space-y-[8px]">

        <Select
          value={platform}
          onValueChange={(value: Platform) => setPlatform(value)}
        />

      </div>

      {/* iPhone Frames Horizontal Scroll */}
      <div className="space-y-[12px]">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-medium">
            Preview - {platformStyles[platform].name} {clipsFolder}
          </h3>
          {availableClips > 0 && (
            <Button
              onClick={handleDownloadAll}
              disabled={isDownloadingAll}
              size="sm"
            >
              <Download className="h-[16px] w-[16px] mr-[8px]" />
              {isDownloadingAll ? 'Downloading...' : `Download All (${availableClips})`}
            </Button>
          )}
        </div>
        <div className="overflow-x-auto overflow-y-hidden pb-[16px]">
          <div className="flex gap-[24px] w-max">
            {frames.map((clip, index) => (
              <IPhoneFrame
                key={index}
                videoSrc={clip}
                index={index + 1}
                aspectRatio={platformStyles[platform].aspectRatio}
                onClick={() => handleFrameClick(clip, index + 1)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <Dialog open={!!selectedClip} onOpenChange={(open) => !open && setSelectedClip(null)}>
        <DialogContent onClose={() => setSelectedClip(null)} className="w-[90vw] max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Clip {selectedClip?.index} Preview</DialogTitle>
          </DialogHeader>
          <DialogBody className="flex flex-col items-center">
            {selectedClip && (
              <div className="relative bg-black rounded-[48px] p-[12px] shadow-2xl border-[4px] border-gray-800">
                {/* Notch */}
                <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[80px] h-[28px] bg-black rounded-b-[16px] z-10 border-x-[3px] border-b-[3px] border-gray-800" />

                {/* Screen */}
                <div
                  className="relative bg-white rounded-[36px] overflow-hidden w-[280px]"
                  style={{ aspectRatio: platformStyles[platform].aspectRatio }}
                >
                  {selectedClip.src ? (
                    <video
                      src={getVideoUrl(selectedClip.src)}
                      className="w-full h-full object-cover"
                      loop
                      autoPlay
                      controls
                      playsInline
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <div className="text-center p-[24px]">
                        <div className="w-[64px] h-[64px] mx-auto mb-[12px] rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-[28px] font-bold text-gray-500">{selectedClip.index}</span>
                        </div>
                        <p className="text-[14px] text-gray-500 font-medium">No clip available</p>
                        <p className="text-[12px] text-gray-400 mt-[8px]">This slot is empty</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Home Indicator */}
                <div className="absolute bottom-[16px] left-1/2 -translate-x-1/2 w-[120px] h-[5px] bg-gray-600 rounded-full" />
              </div>
            )}
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedClip(null)}>
              Close
            </Button>
            {selectedClip?.src && (
              <Button onClick={handleDownload}>
                <Download className="h-[16px] w-[16px] mr-[8px]" />
                Download
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

interface IPhoneFrameProps {
  videoSrc: string | null
  index: number
  aspectRatio: string
  onClick: () => void
}

function IPhoneFrame({ videoSrc, index, aspectRatio, onClick }: IPhoneFrameProps): React.JSX.Element {
  const workStarted = useAppStore((state) => state.workStarted)

  return (
    <div id="clips-preview" className="flex flex-col items-center gap-[12px]">
      {/* iPhone Frame Container */}
      <button
        onClick={onClick}
        className="relative bg-black rounded-[48px] p-[12px] shadow-2xl border-[4px] border-gray-800 transition-transform cursor-pointer hover:scale-105 active:scale-95"
      >
        {/* Notch */}
        <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[100px] h-[32px] bg-black rounded-b-[16px] z-10 border-x-[3px] border-b-[3px] border-gray-800" />

        {/* Screen */}
        <div
          className="relative bg-white rounded-[36px] overflow-hidden w-[280px]"
          style={{ aspectRatio }}
        >
          {videoSrc ? (
            <video
              src={getVideoUrl(videoSrc)}
              className="w-full h-full object-cover"
              loop
              muted
              autoPlay
              playsInline
            />
          ) : (

            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              {workStarted ? (
                <div className="flex flex-col items-center text-base font-medium text-gray-600">
                  <Loader2 className="h-[32px] w-[32px] mb-[12px] animate-spin" />
                  Processing...
                </div>
              ) : (
                <div className="text-center p-[24px]">
                  <div className="w-[80px] h-[80px] mx-auto mb-[16px] rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-[36px] font-bold text-gray-500">
                      {index}
                    </span>
                  </div>

                  <p className="text-[16px] text-gray-500 font-medium">
                    No clip
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-[16px] left-1/2 -translate-x-1/2 w-[120px] h-[5px] bg-gray-600 rounded-full" />
      </button>

      {/* Clip Label */}
      <span className="text-[14px] text-muted-foreground font-medium">Clip {index}</span>
    </div>
  )
}
