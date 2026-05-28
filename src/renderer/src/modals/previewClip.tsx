import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { getVideoUrl } from '@renderer/utils'
import { Download } from 'lucide-react'
import { useState } from 'react'

type Platform = 'tiktok' | 'instagram' | 'youtube'

const platformStyles: Record<Platform, { aspectRatio: string }> = {
    tiktok: { aspectRatio: '9/16' },
    instagram: { aspectRatio: '9/16' },
    youtube: { aspectRatio: '9/16' }
}

interface PreviewClipProps {
    selectedClip: { src: string | null; index: number } | null
    setSelectedClip: (clip: { src: string | null; index: number } | null) => void
}

export function PreviewClip({ selectedClip, setSelectedClip }: PreviewClipProps): React.JSX.Element {
    const [platform, setPlatform] = useState<Platform>('tiktok')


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

                    {selectedClip?.src && (
                        <Button onClick={handleDownload}>
                            <Download className="h-[16px] w-[16px] mr-[8px]" />
                            Download
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}