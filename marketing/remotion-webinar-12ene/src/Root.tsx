import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./marca";
import { V1 } from "./videos/V1";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="V1-el-mito-margen"
        component={V1}
        width={W}
        height={H}
        fps={FPS}
        durationInFrames={FPS * 36}
        defaultProps={{ voz: null, musica: "musica/base-esperanza.mp3" }}
      />
    </>
  );
};
