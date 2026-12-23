import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./marca";
import { Sprite } from "./recortes/Sprite";
import { V1R, V2R, V3R, V4R, V5R, V6R } from "./videos/Videos";

const props = { voz: null, musica: "musica/base-esperanza.mp3" };
const L: [string, React.FC<any>, number][] = [
  ["V1R-collage", V1R, 36],
  ["V2R-dos-empresas", V2R, 34],
  ["V3R-recortes", V3R, 34],
  ["V4R-chat-datos", V4R, 34],
  ["V5R-crecer-huella", V5R, 34],
  ["V6R-ultima-hora", V6R, 34],
];
export const RemotionRoot: React.FC = () => (
  <>
    {L.map(([id, c, d]) => (
      <Composition key={id} id={id} component={c} width={W} height={H} fps={FPS} durationInFrames={FPS * d} defaultProps={props} />
    ))}
    <Composition id="Sprite" component={Sprite} width={800} height={800} fps={FPS} durationInFrames={1} defaultProps={{ quien: "factura" }} />
  </>
);
