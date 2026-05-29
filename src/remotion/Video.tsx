import React from "react";
import {
    AbsoluteFill,
    interpolate,
    OffthreadVideo,
    staticFile,
    useCurrentFrame,
} from "remotion";

interface Caption {
    text: string;
    startFrame: number;
    endFrame: number;
}

interface VideoProps {
    captions: Caption[];
    videoSrc: string;
}

export const Video: React.FC<VideoProps> = ({ captions, videoSrc }) => {
    const frame = useCurrentFrame();

    const active = captions.find(
        (c) => frame >= c.startFrame && frame <= c.endFrame
    );

    return (
        <AbsoluteFill>
            {/* Actual video */}
            <OffthreadVideo
                src={staticFile(videoSrc)}
                volume={1}
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                }}
            />

            {/* Captions overlay */}
            <AbsoluteFill
                style={{
                    justifyContent: "center",
                    alignItems: "center",
                    display: "flex",
                    pointerEvents: "none",
                }}
            >
                {active && (
                    <div
                        style={{
                            color: "white",
                            fontSize: 90,
                            fontWeight: 900,
                            textAlign: "center",
                            textShadow: "0 0 20px rgba(0,0,0,0.9)",
                            padding: "0 40px",
                            maxWidth: "90%",
                            transform: `scale(${interpolate(
                                frame,
                                [active.startFrame, active.startFrame + 5, active.endFrame - 5, active.endFrame],
                                [0.9, 1, 1, 0.9]
                            )})`,
                            transition: "transform 0.2s ease",
                        }}
                    >
                        {active.text}
                    </div>
                )}
            </AbsoluteFill>
        </AbsoluteFill>
    );
};