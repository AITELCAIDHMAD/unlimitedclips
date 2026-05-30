import React, { ReactNode } from 'react';
import ReactPlayer from 'react-player';

interface VimeoPreviewProps {
    videoSrc?: string;
    children?: ReactNode;
    username?: string;
    title?: string;
    views?: string;
    likes?: string;
    isLiked?: boolean;
    verified?: boolean;
}

export const VimeoPreview: React.FC<VimeoPreviewProps> = ({
    videoSrc,
}) => {
    return (
        <div className="w-full max-w-[1/2] mx-auto p-6">
            {/* Vimeo Desktop Player Container */}
            <div className="bg-black rounded-lg overflow-hidden shadow-2xl">
                {/* Video Player */}
                <div className="relative w-full bg-black" style={{ aspectRatio: '16/9' }}>
                    {videoSrc ? (
                        <ReactPlayer
                            src={videoSrc}
                            width="100%"
                            height="100%"
                            playing={false}
                            loop={true}
                            muted={true}
                            controls={true}
                            playsInline={true}
                            style={{ position: 'absolute', top: 0, left: 0 }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-gray-400 text-lg">No video loaded</p>
                            </div>
                        </div>
                    )}
                </div>


            </div>
        </div>
    );
};

export default VimeoPreview;
