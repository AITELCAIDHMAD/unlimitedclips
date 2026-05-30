import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAppStore } from '@renderer/context/zustend'
import { getVideoUrl } from '@renderer/utils'
import { Download, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { PreviewClip } from '../modals/previewClip'
import InstagramFrame from './instagramFrame'
import TikTokFrame from './TiktokFrame'
import { YoutubeFrame } from './youtubeFrame'



type Platform = 'tiktok' | 'instagram' | 'youtube'

// Platform-specific dimensions for iPhone frame content
const platformStyles: Record<Platform, { aspectRatio: string; name: string }> = {
  tiktok: { aspectRatio: '9/16', name: 'TikTok' },
  instagram: { aspectRatio: '9/16', name: 'Instagram Reels' },
  youtube: { aspectRatio: '9/16', name: 'YouTube Shorts' }
}

export function PreviewVideo({ clipsFolder }: { clipsFolder: string }): React.JSX.Element {
  const [platform, setPlatform] = useState<Platform>('instagram')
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


  const handleDownloadAll = async (): Promise<void> => {
    if (videoClips.length === 0) return

    try {
      setIsDownloadingAll(true)
      await window.api.downloadMultipleVideos(videoClips)
      toast.success(`Videos downloaded successfully check your selected folder`)
    } catch (error) {
      console.error('Error downloading all videos:', error)
      toast.error('Error downloading all videos')
    } finally {
      setIsDownloadingAll(false)
    }
  }

  return (
    <div className="space-y-[24px]">


      {/* iPhone Frames Horizontal Scroll */}
      <div className="space-y-[12px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 w-full">
            <span className="text-sm font-medium">
              Clips Preview
            </span>

            <Select
              value={platform}
              onValueChange={(value: Platform) => setPlatform(value)}
            >
              <SelectTrigger className="w-[140px] h-8">
                <SelectValue
                  placeholder="Select a platform"
                  className="text-sm font-medium"
                />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
          <div className="flex gap-[24px] w-max m-[20px]">
            {frames.map((clip, index) => (
              platform === 'instagram' ? <InstagramFrame
                key={index}
                videoSrc={getVideoUrl(videoClips[index])}
                username="username"
                caption="caption"
                audioName="audioName"
                likes="1.2M"
                isLiked={false}
                verified={false}
              />
                : platform === 'tiktok' ? <TikTokFrame
                  key={index}
                  videoSrc={getVideoUrl(videoClips[index])}
                  username="username"
                  caption="caption"
                  audioName="audioName"
                  likes="1.2M"
                  isLiked={false}
                  verified={false}
                />
                  : <YoutubeFrame
                    key={index}
                    videoSrc={getVideoUrl(videoClips[index])}
                    channelName="channelName"
                    title="title"
                    views="1.2M"
                    likes="1.2M"
                    isLiked={false}
                    isDisliked={false}
                    isSubscribed={false}
                    verified={false}
                  />
            ))}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <PreviewClip selectedClip={selectedClip} setSelectedClip={setSelectedClip} />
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
