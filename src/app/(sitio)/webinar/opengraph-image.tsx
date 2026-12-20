import { ImageResponse } from "next/og";

// Imagen al compartir /webinar en WhatsApp, LinkedIn, Facebook, etc. (1200 x 630).
export const alt = "evidencia dura. Webinar gratuito con la Dra. Patricia Lamas · 12 de enero";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphWebinar() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#1C1A1A",
          color: "#FAF6F0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "20px", background: "#FF4438" }} />
          <div style={{ display: "flex", fontSize: "28px", fontWeight: 700, color: "#F7B733" }}>
            WEBINAR GRATUITO EN LÍNEA · CUPO 100
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: "132px", fontWeight: 700, lineHeight: 1 }}>
            evidencia dura<span style={{ color: "#FF4438" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: "24px", fontSize: "36px", maxWidth: "1000px", color: "#FAF6F0" }}>
            Cómo el Capitalismo Consciente protege tu margen bruto en tiempos de crisis.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "28px" }}>
          <div style={{ display: "flex" }}>Dra. Patricia Lamas · Investigadora SNII</div>
          <div style={{ display: "flex", color: "#FF4438", fontWeight: 700 }}>Mar 12 ene · 9:00 a. m. · punto-y-aparte.com/webinar</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
