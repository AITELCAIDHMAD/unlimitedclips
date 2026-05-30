import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { TikTokFrame } from '@renderer/components/TiktokFrame'
import InstagramFrame from '@renderer/components/instagramFrame'
import YoutubeFrame from '@renderer/components/youtubeFrame'
import { getVideoUrl } from '@renderer/utils'
import { Download, X } from 'lucide-react'
import { useState } from 'react'

type Platform = 'tiktok' | 'instagram' | 'youtube'

interface PreviewClipProps {
    selectedClip: { src: string | null; index: number } | null
    setSelectedClip: (clip: { src: string | null; index: number } | null) => void
    platform: Platform
}

export function PreviewClipModal({ selectedClip, setSelectedClip, platform: initialPlatform }: PreviewClipProps): React.JSX.Element {
    const [selectedPlatform, setSelectedPlatform] = useState<Platform>(initialPlatform)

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
            <DialogContent onClose={() => setSelectedClip(null)} className="w-screen h-screen max-w-none max-h-screen p-0 m-0 flex flex-col">

                {/* Top Bar with Title, Platform Selector, Download and Close Buttons */}
                <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-gradient-to-b from-black/70 to-transparent">
                    <div className="flex items-center gap-4">
                        <DialogTitle className="text-white text-lg font-semibold">
                            Clip {selectedClip?.index} Preview
                        </DialogTitle>

                        {/* Platform Selector */}
                        <div className="flex items-center gap-2 bg-black/50 rounded-lg p-1">
                            <Button
                                onClick={() => setSelectedPlatform('tiktok')}
                                className={`${selectedPlatform === 'tiktok'
                                        ? 'bg-white text-black dark:bg-white dark:text-black'
                                        : 'bg-transparent text-white hover:bg-white/20'
                                    } transition-all`}
                            >
                                TikTok
                            </Button>
                            <Button
                                onClick={() => setSelectedPlatform('instagram')}
                                className={`${selectedPlatform === 'instagram'
                                        ? 'bg-white text-black dark:bg-white dark:text-black'
                                        : 'bg-transparent text-white hover:bg-white/20'
                                    } transition-all`}
                            >
                                Instagram
                            </Button>
                            <Button
                                onClick={() => setSelectedPlatform('youtube')}
                                className={`${selectedPlatform === 'youtube'
                                        ? 'bg-white text-black dark:bg-white dark:text-black'
                                        : 'bg-transparent text-white hover:bg-white/20'
                                    } transition-all`}
                            >
                                YouTube
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        {selectedClip?.src && (
                            <Button
                                onClick={handleDownload}
                                className="bg-white/90 hover:bg-white text-black dark:bg-white/90 dark:hover:bg-white dark:text-black"
                            >
                                <Download className="h-4 w-4 mr-1" />
                                Download
                            </Button>
                        )}
                        <Button
                            onClick={() => setSelectedClip(null)}
                            className="bg-white/90 hover:bg-white text-black dark:bg-white/90 dark:hover:bg-white dark:text-black"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                <DialogBody className="flex flex-col items-center justify-center w-full h-full flex-1 p-0">

                    <>

                        {selectedPlatform === 'instagram' && (
                            <InstagramFrame
                                videoSrc={getVideoUrl(selectedClip?.src || '')}
                                muted={false}
                                username="username"
                                caption="caption"
                                audioName="audioName"
                                likes="1.2M"
                                isLiked={false}
                                verified={false}
                            />
                        )}
                        {selectedPlatform === 'tiktok' && (
                            <TikTokFrame
                                videoSrc={getVideoUrl(selectedClip?.src || '')}
                                muted={false}
                                username="username"
                                caption="caption"
                                audioName="audioName"
                                likes="1.2M"
                                isLiked={false}
                                verified={false}
                            />
                        )}
                        {selectedPlatform === 'youtube' && (
                            <YoutubeFrame
                                videoSrc={getVideoUrl(selectedClip?.src || '')}
                                muted={false}
                                channelName="channelName"
                                title="title"
                                views="1.2M"
                                likes="1.2M"
                                isLiked={false}
                                isDisliked={false}
                                isSubscribed={false}
                                verified={false}
                            />
                        )}
                        {!selectedClip?.src && (
                            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                                <div className="text-center p-6">
                                    <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
                                        <span className="text-3xl font-bold text-gray-500 dark:text-gray-400">{selectedClip?.index}</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>

                </DialogBody>
            </DialogContent>
        </Dialog>
    )
}