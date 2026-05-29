import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";

export const RemotionRoot = () => {
    return (
        <>
            <Composition
                id="CaptionVideo"
                component={Video as any}
                durationInFrames={900}
                fps={30}
                width={1080}
                height={1920}
                defaultProps={{
                    captions: [],
                    videoSrc: "",
                }}
                calculateMetadata={({ props }: any) => {
                    const fps = 30;
                    
                    // Calculate duration from captions if available
                    if (props.captions && props.captions.length > 0) {
                        const lastCaption = props.captions[props.captions.length - 1];
                        const durationInFrames = Math.max(
                            lastCaption.endFrame + 30, // Add 1 second buffer
                            900 // Minimum 30 seconds at 30fps
                        );
                        
                        return {
                            durationInFrames,
                            fps,
                        };
                    }

                    return {
                        durationInFrames: 900, // Default 30 seconds
                        fps,
                    };
                }}
            />
        </>
    );
};