import React, { useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";
import { loadFont } from "@remotion/fonts";

const CARGAS = [
  { family: "Inter Tight", url: staticFile("fuentes/inter-tight-latin-700-normal.woff"), weight: "700" },
  { family: "Inter", url: staticFile("fuentes/inter-latin-400-normal.woff"), weight: "400" },
  { family: "Inter", url: staticFile("fuentes/inter-latin-600-normal.woff"), weight: "600" },
  { family: "Fraunces", url: staticFile("fuentes/fraunces-latin-400-italic.woff"), weight: "400", style: "italic" },
  { family: "Fraunces", url: staticFile("fuentes/fraunces-latin-600-italic.woff"), weight: "600", style: "italic" },
];

export const Fuentes: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("fuentes"));
  const [listo, setListo] = useState(false);
  useEffect(() => {
    Promise.all(CARGAS.map((c) => loadFont(c))).then(() => {
      setListo(true);
      continueRender(handle);
    });
  }, [handle, continueRender]);
  return listo ? <>{children}</> : null;
};
