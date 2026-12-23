import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./marca";
import { V1 } from "./videos/V1";
import { V1R } from "./videos/V1R";
import { Sprite } from "./recortes/Sprite";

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
      <Composition id="V1R-collage" component={V1R} width={W} height={H} fps={FPS} durationInFrames={FPS * 36} defaultProps={{ voz: null, musica: "musica/base-esperanza.mp3" }} />
      <Composition id="Sprite" component={Sprite} width={800} height={800} fps={FPS} durationInFrames={1} defaultProps={{ quien: "factura" }} />
    </>
  );
};
