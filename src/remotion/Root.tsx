import React from "react";
import { Composition } from "remotion";
import { MotionBannerComposition } from "./MotionBannerComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MotionBanner"
        component={MotionBannerComposition}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          headlineText: "DIGITAL IT & MOTION",
          subText: "Muhammad Nur Rifqi Baharis — Creative Technologist",
          accentColor: "#ff6a16",
        }}
      />
    </>
  );
};
