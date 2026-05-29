import React from "react";
import { fps, useCurrentFrame } from "remotion";

export const Video = ({ captions }) => {
    const frame = useCurrentFrame();
    const time = frame / fps;

    const active = captions.find(
        (c) => time >= c.start && time <= c.end
    );

    return (
        <div style={{ flex: 1, backgroundColor: "black" }}>
            <video src="input.mp4" />

            <div
                style={{
                    position: "absolute",
                    bottom: 120,
                    width: "100%",
                    textAlign: "center",
                    fontSize: 60,
                    color: "white",
                }}
            >
                {active?.text}
            </div>
        </div>
    );
};