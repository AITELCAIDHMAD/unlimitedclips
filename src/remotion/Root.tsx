import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";

export const RemotionRoot = () => {
    return (
        <>
            <Composition
                id="CaptionVideo"
                component={Video as any}
                durationInFrames={1000}
                fps={30}
                width={1080}
                height={1920}
                defaultProps={{
                    captions: [],
                    videoSrc: "",
                }}
            />
        </>
    );
};