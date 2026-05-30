import { HomeIcon, PlusIcon } from 'lucide-react';
import React from 'react';

interface YoutubeFrameProps {
    videoSrc?: string;
    muted?: boolean;
    loop?: boolean;
    autoplay?: boolean;
    channelName?: string;
    title?: string;
    views?: string;
    likes?: string;
    isLiked?: boolean;
    isDisliked?: boolean;
    isSubscribed?: boolean;
    verified?: boolean;
}

export const YoutubeFrame: React.FC<YoutubeFrameProps> = ({
    videoSrc,
    muted = true,
    loop = false,
    autoplay = false,
    channelName = 'ChannelName',
    title = 'Amazing Short Video! 🎥',
    views = '1.2M views',
    likes = '125K',
    isLiked = false,
    isDisliked = false,
    isSubscribed = false,
    verified = false
}) => {
    return (
        <div className="flex items-center justify-center  p-8">
            {/* iPhone 17 Frame */}
            <div className="relative w-[390px] h-[750px]  bg-black rounded-[60px] shadow-2xl border-[14px] border-gray-900 overflow-hidden">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-[37px] bg-black rounded-b-[20px] z-50"></div>

                {/* Screen Content */}
                <div className="relative w-full h-full bg-black overflow-hidden">
                    {/* Status Bar */}
                    <div className="absolute top-0 left-0 right-0 h-[54px] z-40 flex items-center justify-between px-8 pt-2 text-white">
                        <div className="text-[15px] font-semibold">9:41</div>
                        <div className="flex items-center gap-1">
                            {/* Signal */}
                            <svg className="w-[18px] h-[12px]" viewBox="0 0 18 12" fill="white">
                                <rect x="0" y="7" width="3" height="5" rx="1" />
                                <rect x="5" y="4" width="3" height="8" rx="1" />
                                <rect x="10" y="1" width="3" height="11" rx="1" />
                                <rect x="15" y="0" width="3" height="12" rx="1" />
                            </svg>
                            {/* WiFi */}
                            <svg className="w-[18px] h-[14px]" viewBox="0 0 18 14" fill="white">
                                <path d="M9 14C9.825 14 10.5 13.325 10.5 12.5C10.5 11.675 9.825 11 9 11C8.175 11 7.5 11.675 7.5 12.5C7.5 13.325 8.175 14 9 14Z" />
                                <path d="M9 9C10.654 9 12 10.346 12 12H11C11 10.897 10.103 10 9 10C7.897 10 7 10.897 7 12H6C6 10.346 7.346 9 9 9Z" fillOpacity="0.6" />
                                <path d="M9 6C12.309 6 15 8.691 15 12H14C14 9.243 11.757 7 9 7C6.243 7 4 9.243 4 12H3C3 8.691 5.691 6 9 6Z" fillOpacity="0.3" />
                            </svg>
                            {/* Battery */}
                            <svg className="w-[27px] h-[13px]" viewBox="0 0 27 13" fill="white">
                                <rect x="0" y="0" width="22" height="13" rx="2.5" stroke="white" strokeWidth="1" fill="none" />
                                <rect x="2" y="2" width="17" height="9" rx="1" fill="white" />
                                <rect x="23" y="4" width="3" height="5" rx="1" fill="white" fillOpacity="0.4" />
                            </svg>
                        </div>
                    </div>

                    {/* YouTube Shorts Top Bar */}
                    <div className="absolute top-[54px] left-0 right-0 h-[52px] z-40 flex items-center justify-between px-4 bg-transparent">
                        <div className="flex items-center gap-3">
                            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                                <path d="M21.58 7.19c-.23-.86-.91-1.54-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42c-.86.23-1.54.91-1.77 1.77C2 8.75 2 12 2 12s0 3.25.42 4.81c.23.86.91 1.54 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42c.86-.23 1.54-.91 1.77-1.77C22 15.25 22 12 22 12s0-3.25-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
                            </svg>
                            <span className="text-white font-bold text-[18px]">Shorts</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="text-white">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                            <button className="text-white">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </button>
                            <button className="text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="5" r="1.5" />
                                    <circle cx="12" cy="12" r="1.5" />
                                    <circle cx="12" cy="19" r="1.5" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Video Content Area */}
                    <div className="absolute inset-0 bg-black">

                        <div className="w-full h-full flex items-center justify-center text-white text-2xl font-semibold">
                            <video src={videoSrc} className="w-full h-full object-cover" controls muted={muted} loop={loop} autoPlay={autoplay} />
                        </div>

                    </div>

                    {/* Right Side Action Buttons */}
                    <div className="absolute right-3 bottom-[180px] z-30 flex flex-col items-center gap-6">
                        {/* Like Button (Thumbs Up) */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center bg-gray-800/70 rounded-full">
                                {isLiked ? (
                                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                                        <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                                    </svg>
                                ) : (
                                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                                    </svg>
                                )}
                            </button>
                            <span className="text-white text-xs font-semibold">{likes}</span>
                        </div>

                        {/* Dislike Button (Thumbs Down) */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center bg-gray-800/70 rounded-full">
                                {isDisliked ? (
                                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                                        <path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z" />
                                    </svg>
                                ) : (
                                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                        <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
                                    </svg>
                                )}
                            </button>
                            <span className="text-white text-xs font-semibold">Dislike</span>
                        </div>

                        {/* Comment Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center bg-gray-800/70 rounded-full">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            </button>
                            <span className="text-white text-xs font-semibold">432</span>
                        </div>

                        {/* Share Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center bg-gray-800/70 rounded-full">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                                    <polyline points="16 6 12 2 8 6" />
                                    <line x1="12" y1="2" x2="12" y2="15" />
                                </svg>
                            </button>
                            <span className="text-white text-xs font-semibold">Share</span>
                        </div>

                        {/* More Button */}
                        <button className="w-11 h-11 flex items-center justify-center bg-gray-800/70 rounded-full">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="5" r="1.5" fill="white" />
                                <circle cx="12" cy="12" r="1.5" fill="white" />
                                <circle cx="12" cy="19" r="1.5" fill="white" />
                            </svg>
                        </button>

                        {/* Channel Avatar */}
                        <div className="mt-2">
                            <div className="w-9 h-9 rounded-full border-2 border-white bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                                <span className="text-white text-xs font-bold">{channelName[0]}</span>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Channel Info and Title */}
                    <div className="absolute left-0 right-0 bottom-[100px] z-30 px-4 pb-4">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 border-2 border-white flex items-center justify-center">
                                <span className="text-white text-sm font-bold">{channelName[0]}</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-white font-semibold text-[15px]">{channelName}</span>
                                    {verified && (
                                        <svg className="w-[14px] h-[14px]" viewBox="0 0 24 24" fill="gray">
                                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zM10 17l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                    )}
                                </div>
                                <span className="text-gray-300 text-xs">{views}</span>
                            </div>
                            <button className={`px-4 py-2 rounded-full text-sm font-semibold ${isSubscribed
                                ? 'bg-gray-600 text-white'
                                : 'bg-white text-black'
                                }`}>
                                {isSubscribed ? 'Subscribed' : 'Subscribe'}
                            </button>
                        </div>
                        <p className="text-white text-sm line-clamp-2">{title}</p>
                    </div>

                    {/* Bottom Navigation Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[90px] bg-black border-t border-gray-800 z-40">
                        <div className="flex items-center justify-around pt-2 pb-6">
                            {/* Home */}
                            <button className="flex flex-col items-center gap-1">
                                <HomeIcon size={24} color="white" />
                                <span className="text-white text-[10px]">Home</span>
                            </button>

                            {/* Shorts */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                                    <path d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-4.33c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25z" />
                                </svg>
                                <span className="text-white text-[10px]">Shorts</span>
                            </button>

                            {/* Upload */}
                            <button className="flex flex-col items-center gap-1">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <PlusIcon size={20} color="black" />
                                </div>
                            </button>

                            {/* Subscriptions */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                                    <path d="M20 7H4V6h16v1zm2 2v12H2V9h20zm-7 6l-5-3v6l5-3zm2-12H7v1h10V3z" />
                                </svg>
                                <span className="text-white text-[10px]">Subscriptions</span>
                            </button>

                            {/* Library */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
                                    <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9h-4v4h-2v-4H9V9h4V5h2v4h4v2z" />
                                </svg>
                                <span className="text-white text-[10px]">Library</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default YoutubeFrame;
