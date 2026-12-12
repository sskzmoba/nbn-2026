import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Enlarge a small guest photo to the site's 480 px with a light sharpen and gentle colour.
// Same crop as the original; nothing on the face is redrawn.
// With `cutout` (a PNG of the person with a transparent background, made locally with
// @imgly/background-removal-node), the background is softened like a shallow-focus portrait:
// the original, blurred and toned down, behind the sharp cut-out.
// `position` (CSS object-position) chooses the crop when the photo is not square, e.g. "50% 13%" keeps the hair.
export const PhotoTune: React.FC<{ photo: string; cutout?: string; position?: string }> = ({ photo, cutout, position = "50% 50%" }) => {
  const look = "url(#tune-sharpen) saturate(0.9) contrast(1.04) brightness(1.01)";
  return (
    <AbsoluteFill style={{ background: "#5d6470" }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id="tune-sharpen"><feConvolveMatrix order="3" kernelMatrix="0 -0.3 0 -0.3 2.2 -0.3 0 -0.3 0" preserveAlpha="true" /></filter>
      </svg>
      {cutout ? (
        <>
          <Img src={staticFile(`speakers/${photo}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "blur(16px) saturate(0.45) brightness(0.82)", transform: "scale(1.12)" }} />
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, rgba(255,255,255,.10), rgba(15,37,71,.22))" }} />
          <Img src={staticFile(`speakers/${cutout}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: look }} />
        </>
      ) : (
        <Img src={staticFile(`speakers/${photo}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position, filter: look }} />
      )}
    </AbsoluteFill>
  );
};
