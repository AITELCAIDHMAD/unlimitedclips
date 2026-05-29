import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";

export const Root = () => {
    return (
        <Composition
            id="Video"
            component={Video}
            durationInFrames={300}
            fps={30}
            width={1080}
            height={1920}
            defaultProps={{
                captions: [],
            }}
        />
    );
};