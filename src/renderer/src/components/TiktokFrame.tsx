import { BookmarkIcon, HomeIcon, MessageCircleIcon, PlusIcon, UserIcon } from 'lucide-react';
import React from 'react';

interface TikTokFrameProps {
    videoSrc?: string;
    muted?: boolean;
    loop?: boolean;
    autoplay?: boolean;
    username?: string;
    caption?: string;
    audioName?: string;
    likes?: string;
    comments?: string;
    shares?: string;
    isLiked?: boolean;
    verified?: boolean;
}

export const TikTokFrame: React.FC<TikTokFrameProps> = ({
    videoSrc,
    muted = true,
    loop = false,
    autoplay = false,
    username = 'username',
    caption = 'Check out this amazing video! 🎥✨ #fyp #viral',
    audioName = 'Original Sound',
    likes = '1.2M',
    comments = '8,234',
    shares = '12.5K',
    isLiked = false,
    verified = false
}) => {
    return (
        <div className="flex items-center justify-center  p-8">
            {/* iPhone 17 Frame */}
            <div className="relative w-[393px] h-[852px] bg-black rounded-[60px] shadow-2xl border-[14px] border-gray-900 overflow-hidden">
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

                    {/* TikTok Top Bar - Following/For You */}
                    <div className="absolute top-[54px] left-0 right-0 h-[52px] z-40 flex items-center justify-center gap-6 bg-transparent">
                        <button className="text-white/60 font-semibold text-[17px]">
                            Following
                        </button>
                        <button className="text-white font-bold text-[18px] relative">
                            For You
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full"></div>
                        </button>
                        <button className="absolute right-4 text-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* Video Content Area */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">

                        <div className="w-full h-full flex items-center justify-center text-white text-2xl font-semibold">
                            <video src={videoSrc} className="w-full h-full object-cover" controls muted={muted} loop={loop} autoPlay={autoplay} />
                        </div>

                    </div>

                    {/* Right Side Action Buttons */}
                    <div className="absolute right-3 bottom-[180px] z-30 flex flex-col items-center gap-5">
                        {/* Profile Picture */}
                        <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 border-2 border-white"></div>
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#FE2C55] rounded-full flex items-center justify-center">
                                <PlusIcon size={16} color="white" strokeWidth={3} />
                            </div>
                        </div>

                        {/* Like Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                {isLiked ? (
                                    <svg className="w-9 h-9" viewBox="0 0 48 48" fill="#FE2C55">
                                        <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
                                    </svg>
                                ) : (
                                    <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="2">
                                        <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
                                    </svg>
                                )}
                            </button>
                            <span className="text-white text-[11px] font-semibold">{likes}</span>
                        </div>

                        {/* Comment Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                <MessageCircleIcon size={32} color="white" fill="none" strokeWidth={1.5} />
                            </button>
                            <span className="text-white text-[11px] font-semibold">{comments}</span>
                        </div>

                        {/* Bookmark/Favorites Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                <BookmarkIcon size={30} color="white" fill="none" strokeWidth={1.5} />
                            </button>
                            <span className="text-white text-[11px] font-semibold">Save</span>
                        </div>

                        {/* Share Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="white">
                                    <path d="M13.5 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm15 30a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm15-15a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z" />
                                    <path d="M16.5 11.5l12 6m0 12l-12 6" stroke="white" strokeWidth="3" fill="none" />
                                </svg>
                            </button>
                            <span className="text-white text-[11px] font-semibold">{shares}</span>
                        </div>

                        {/* Spinning Audio Disc */}
                        <div className="mt-1">
                            <div className="w-11 h-11 rounded-full border-2 border-white bg-gradient-to-br from-gray-800 to-gray-900 animate-spin-slow flex items-center justify-center">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
                                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Username and Caption */}
                    <div className="absolute left-0 right-16 bottom-[100px] z-30 px-4 pb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-white font-bold text-[16px]">@{username}</span>
                            {verified && (
                                <svg className="w-[16px] h-[16px]" viewBox="0 0 48 48" fill="none">
                                    <circle cx="24" cy="24" r="24" fill="#20D5EC" />
                                    <path d="M17 24l7 7 14-14" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                                </svg>
                            )}
                        </div>
                        <p className="text-white text-[15px] mb-3 line-clamp-2">{caption}</p>
                        <div className="flex items-center gap-2">
                            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="white">
                                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                            </svg>
                            <span className="text-white text-[14px] font-medium">{audioName}</span>
                        </div>
                    </div>

                    {/* Bottom Navigation Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[90px] bg-black z-40">
                        <div className="flex items-center justify-around pt-3 pb-6 px-2">
                            {/* Home */}
                            <button className="flex flex-col items-center gap-1">
                                <HomeIcon size={26} color="white" fill="white" />
                                <span className="text-white text-[11px] font-medium">Home</span>
                            </button>

                            {/* Friends/Discover */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-7 h-7" viewBox="0 0 48 48" fill="white">
                                    <path d="M18 12a6 6 0 1 1 0 12 6 6 0 0 1 0-12zm12 0a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM6 36c0-6.627 5.373-12 12-12s12 5.373 12 12H6zm24 0c0-6.627 5.373-12 12-12s12 5.373 12 12H30z" />
                                </svg>
                                <span className="text-white/60 text-[11px] font-medium">Friends</span>
                            </button>

                            {/* Create - Special TikTok Plus Button */}
                            <button className="flex flex-col items-center -mt-2">
                                <div className="relative w-12 h-7 mb-1">
                                    <div className="absolute left-0 w-10 h-7 bg-[#00F2EA] rounded-lg transform -rotate-12"></div>
                                    <div className="absolute right-0 w-10 h-7 bg-[#FE2C55] rounded-lg transform rotate-12"></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-10 h-7 bg-white rounded-lg flex items-center justify-center">
                                            <PlusIcon size={20} color="black" strokeWidth={3} />
                                        </div>
                                    </div>
                                </div>
                            </button>

                            {/* Inbox */}
                            <button className="flex flex-col items-center gap-1">
                                <MessageCircleIcon size={26} color="white" fill="none" strokeWidth={1.8} />
                                <span className="text-white/60 text-[11px] font-medium">Inbox</span>
                            </button>

                            {/* Profile */}
                            <button className="flex flex-col items-center gap-1">
                                <UserIcon size={26} color="white" fill="none" strokeWidth={1.8} />
                                <span className="text-white/60 text-[11px] font-medium">Me</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
        </div>
    );
};

export default TikTokFrame;
