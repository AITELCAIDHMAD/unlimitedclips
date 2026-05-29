import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const Video = ({ captions }) => {
    const frame = useCurrentFrame();

    const active = captions.find(
        (c) => frame >= c.startFrame && frame <= c.endFrame
    );

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "black",
                justifyContent: "center",
                alignItems: "center",
                display: "flex",
            }}
        >
            <div
                style={{
                    color: "white",
                    fontSize: 90,
                    fontWeight: 900,
                    textAlign: "center",
                    transform: active
                        ? `scale(${interpolate(
                            frame,
                            [active.startFrame, active.endFrame],
                            [1, 1.2]
                        )})`
                        : "scale(1)",
                }}
            >
                {active?.text ?? ""}
            </div>
        </AbsoluteFill>
    );
};