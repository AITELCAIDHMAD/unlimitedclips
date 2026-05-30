import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { TikTokFrame } from '@renderer/components/TiktokFrame'
import InstagramFrame from '@renderer/components/instagramFrame'
import YoutubeFrame from '@renderer/components/youtubeFrame'
import { getVideoUrl } from '@renderer/utils'
import { Download, X } from 'lucide-react'

type Platform = 'tiktok' | 'instagram' | 'youtube'

interface PreviewClipProps {
    selectedClip: { src: string | null; index: number } | null
    setSelectedClip: (clip: { src: string | null; index: number } | null) => void
    platform: Platform
}

export function PreviewClipModal({ selectedClip, setSelectedClip, platform }: PreviewClipProps): React.JSX.Element {

    const handleDownload = async (): Promise<void> => {
        if (!selectedClip || !selectedClip.src) return

        try {
            await window.api.downloadVideo(selectedClip.src)
        } catch (error) {
            console.error('Error downloading video:', error)
        }
    }
    return (
        <Dialog open={!!selectedClip} onOpenChange={(open) => !open && setSelectedClip(null)}>
            <DialogContent onClose={() => setSelectedClip(null)} className="w-screen h-screen max-w-none max-h-none p-0 m-0">
                
                {/* Top Bar with Close and Download Buttons */}
                <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
                    <DialogTitle className="text-white text-lg font-semibold">
                        Clip {selectedClip?.index} Preview
                    </DialogTitle>
                    <div className="flex items-center gap-2">
                        {selectedClip?.src && (
                            <Button 
                                onClick={handleDownload}
                                className="bg-white/90 hover:bg-white text-black dark:bg-white/90 dark:hover:bg-white dark:text-black"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Download
                            </Button>
                        )}
                        <Button 
                            onClick={() => setSelectedClip(null)}
                            variant="ghost"
                            size="icon"
                            className="text-white hover:bg-white/20"
                        >
                            <X className="h-6 w-6" />
                        </Button>
                    </div>
                </div>

                <DialogBody className="flex flex-col items-center justify-center w-full h-full p-0">
                    {selectedClip && (
                        <>
                            {selectedClip.src ? (
                                platform === 'instagram' ? (
                                    <InstagramFrame
                                        videoSrc={getVideoUrl(selectedClip.src)}
                                        username="username"
                                        caption="caption"
                                        audioName="audioName"
                                        likes="1.2M"
                                        isLiked={false}
                                        verified={false}
                                    />
                                ) : platform === 'tiktok' ? (
                                    <TikTokFrame
                                        videoSrc={getVideoUrl(selectedClip.src)}
                                        username="username"
                                        caption="caption"
                                        audioName="audioName"
                                        likes="1.2M"
                                        isLiked={false}
                                        verified={false}
                                    />
                                ) : platform === 'youtube' ? (
                                    <YoutubeFrame
                                        videoSrc={getVideoUrl(selectedClip.src)}
                                        channelName="channelName"
                                        title="title"
                                        views="1.2M"
                                        likes="1.2M"
                                        isLiked={false}
                                        isDisliked={false}
                                        isSubscribed={false}
                                        verified={false}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                                        <div className="text-center p-6">
                                            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                                                <span className="text-3xl font-bold text-gray-500 dark:text-gray-400">{selectedClip.index}</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            ) : null}

                            {/* Home Indicator */}
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[120px] h-[5px] bg-gray-600 dark:bg-gray-400 rounded-full" />
                        </>
                    )}
                </DialogBody>
            </DialogContent>
        </Dialog>
    )
}