import React, { ReactNode } from 'react';

interface InstagramFrameProps {
    children?: ReactNode;
    username?: string;
    caption?: string;
    audioName?: string;
    likes?: string;
    isLiked?: boolean;
    verified?: boolean;
}

export const InstagramFrame: React.FC<InstagramFrameProps> = ({
    children,
    username = 'username',
    caption = 'Check out this amazing video! 🎥✨',
    audioName = 'Original Audio',
    likes = '1.2M',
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

                    {/* Instagram Top Bar */}
                    <div className="absolute top-[54px] left-0 right-0 h-[52px] z-40 flex items-center justify-between px-4 bg-transparent">
                        <div className="flex items-center gap-3 flex-1">
                            <button className="text-white">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <div className="flex items-center gap-2">
                                <span className="text-white font-semibold text-[16px]">{username}</span>
                                {verified && (
                                    <svg className="w-[14px] h-[14px]" viewBox="0 0 40 40" fill="none">
                                        <path d="M20 2L24.3 9.2L32 12.4L28.2 19.8L30.6 28L20 25.6L9.4 28L11.8 19.8L8 12.4L15.7 9.2L20 2Z" fill="#3897F0" />
                                        <path d="M17.5 22L14 18.5L15.4 17.1L17.5 19.2L23.6 13.1L25 14.5L17.5 22Z" fill="white" />
                                    </svg>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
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
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
                        {children || (
                            <div className="w-full h-full flex items-center justify-center text-white text-2xl font-semibold">
                                Your Video Here
                            </div>
                        )}
                    </div>

                    {/* Right Side Action Buttons */}
                    <div className="absolute right-3 bottom-[180px] z-30 flex flex-col items-center gap-6">
                        {/* Like Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                {isLiked ? (
                                    <svg className="w-8 h-8" viewBox="0 0 48 48" fill="#FF3040">
                                        <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5z" />
                                    </svg>
                                ) : (
                                    <svg className="w-8 h-8" viewBox="0 0 48 48" fill="white">
                                        <path d="M34.6 3.1c-4.5 0-7.9 1.8-10.6 5.6-2.7-3.7-6.1-5.5-10.6-5.5C6 3.1 0 9.6 0 17.6c0 7.3 5.4 12 10.6 16.5.6.5 1.3 1.1 1.9 1.7l2.3 2c4.4 3.9 6.6 5.9 7.6 6.5.5.3 1.1.5 1.6.5s1.1-.2 1.6-.5c1-.6 2.8-2.2 7.8-6.8l2-1.8c.7-.6 1.3-1.2 2-1.7C42.7 29.6 48 25 48 17.6c0-8-6-14.5-13.4-14.5zm-3 29.4c-.74.62-1.5 1.3-2.2 2-.6.6-1.3 1.2-1.9 1.8-4.8 4.3-6.5 5.7-7.2 6.3-.4.3-.8.3-1.2 0-.6-.6-2.4-2-7.4-6.5l-2.3-2c-.6-.5-1.2-1-1.8-1.6C8.5 28.5 3.9 24.5 3.9 17.6c0-5.9 4.3-10.5 9.7-10.5 3.6 0 6.4 1.5 8.8 4.7.4.5 1 .8 1.6.8s1.2-.3 1.6-.8c2.4-3.2 5.2-4.7 8.8-4.7 5.4 0 9.7 4.6 9.7 10.5-.1 6.9-4.7 10.9-9.6 15.2z" />
                                    </svg>
                                )}
                            </button>
                            <span className="text-white text-xs font-semibold">{likes}</span>
                        </div>

                        {/* Comment Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="white">
                                    <path d="M47.5 46.1l-2.8-11c1.8-3.3 2.8-7.1 2.8-11.1C47.5 11 37 .5 24 .5S.5 11 .5 24 11 47.5 24 47.5c4 0 7.8-1 11.1-2.8l11 2.8c.8.2 1.6-.6 1.4-1.4zm-3-22.1c0 4-1 7-2.6 10-.2.4-.3.9-.2 1.4l2.1 8.4-8.3-2.1c-.5-.1-1 0-1.4.2-3 1.6-6 2.6-10 2.6-11.4 0-20.6-9.2-20.6-20.5S12.7 3.5 24 3.5 44.5 12.7 44.5 24z" />
                                </svg>
                            </button>
                            <span className="text-white text-xs font-semibold">1,234</span>
                        </div>

                        {/* Share Button */}
                        <div className="flex flex-col items-center gap-1">
                            <button className="w-11 h-11 flex items-center justify-center">
                                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="white">
                                    <path d="M47.8 3.8c-.3-.5-.8-.8-1.3-.8h-45C.9 3.1.3 3.5.1 4S0 5.2.4 5.7l15.9 15.6 5.5 22.6c.1.6.6 1 1.2 1.1h.2c.5 0 1-.3 1.3-.7l23.2-39c.4-.4.4-1 .1-1.5zM5.2 6.1h35.5L18 18.7 5.2 6.1zm18.7 33.6l-4.4-18.4L42.4 8.6 23.9 39.7z" />
                                </svg>
                            </button>
                            <span className="text-white text-xs font-semibold">567</span>
                        </div>

                        {/* More Button */}
                        <button className="w-11 h-11 flex items-center justify-center">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="5" r="1.5" fill="white" />
                                <circle cx="12" cy="12" r="1.5" fill="white" />
                                <circle cx="12" cy="19" r="1.5" fill="white" />
                            </svg>
                        </button>

                        {/* Audio/Profile Picture */}
                        <div className="mt-2">
                            <div className="w-9 h-9 rounded-lg border-2 border-white bg-gradient-to-br from-purple-400 to-pink-600 animate-spin-slow"></div>
                        </div>
                    </div>

                    {/* Bottom Username and Caption */}
                    <div className="absolute left-0 right-0 bottom-[100px] z-30 px-4 pb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-pink-600 border-2 border-white"></div>
                            <span className="text-white font-semibold text-[15px]">{username}</span>
                            <button className="px-4 py-1 border border-white rounded-lg text-white text-sm font-semibold">
                                Follow
                            </button>
                        </div>
                        <p className="text-white text-sm mb-2 line-clamp-2">{caption}</p>
                        <div className="flex items-center gap-2">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
                                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                            </svg>
                            <span className="text-white text-xs font-medium">{audioName} · Original audio</span>
                        </div>
                    </div>

                    {/* Bottom Navigation Bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[90px] bg-black border-t border-gray-800 z-40">
                        <div className="flex items-center justify-around pt-2 pb-6">
                            {/* Home */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                                    <path d="M9.005 16.545a2.997 2.997 0 012.997-2.997h0A2.997 2.997 0 0115 16.545V22h7V11.543L12 2 2 11.543V22h7.005z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
                                </svg>
                            </button>

                            {/* Search */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                            </button>

                            {/* Reels (Active) */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="white">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M1.5 6a2.5 2.5 0 012.5-2.5h16A2.5 2.5 0 0122.5 6v12a2.5 2.5 0 01-2.5 2.5H4A2.5 2.5 0 011.5 18V6zm6.5 5.5v5L14.5 14 8 11.5z" />
                                </svg>
                            </button>

                            {/* Shop */}
                            <button className="flex flex-col items-center gap-1">
                                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 5.5M17 13l1.5 5.5M9.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                                </svg>
                            </button>

                            {/* Profile */}
                            <button className="flex flex-col items-center gap-1">
                                <div className="w-7 h-7 rounded-full border-2 border-gray-400 bg-gradient-to-br from-blue-400 to-purple-600"></div>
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

export default InstagramFrame;
