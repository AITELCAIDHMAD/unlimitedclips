import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PreviewClipModal } from '@renderer/modals/previewClipModal'
import { getVideoUrl } from '@renderer/utils'
import { Download } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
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

export function ClipsPreview({ clipsFolder }: { clipsFolder: string }): React.JSX.Element {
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
    <>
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
              {frames.map((_, index) => (
                <div className="cursor-pointer" onClick={() => handleFrameClick(videoClips[index], index)}>
                  {platform === 'instagram' && (<InstagramFrame
                    key={index}
                    videoSrc={getVideoUrl(videoClips[index])}
                    username="username"
                    caption="caption"
                    audioName="audioName"
                    likes="1.2M"
                    isLiked={false}
                    verified={false}
                  />
                  )}
                  {platform === 'tiktok' && (<TikTokFrame
                    key={index}
                    videoSrc={getVideoUrl(videoClips[index])}
                    username="username"
                    caption="caption"
                    audioName="audioName"
                    likes="1.2M"
                    isLiked={false}
                    verified={false}
                  />
                  )}


                  {platform === 'youtube' && (<YoutubeFrame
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
                  />)}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>



      {selectedClip && (
        <PreviewClipModal selectedClip={selectedClip} setSelectedClip={setSelectedClip} platform={platform as Platform} />
      )}

    </>
  )
}

