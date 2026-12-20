/* A short, silent, looping screen recording: how a build behaves, where a
   screenshot can only show how it looks.

   It autoplays because it carries no sound and needs no decision, but it stops
   for anyone who asks for reduced motion, and it always offers a pause control:
   looping motion longer than five seconds has to be pausable (WCAG 2.2.2). */

import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { prefersReducedMotion } from "../../utils/motion";
import { INK, WARM, frame } from "./primitives.jsx";

export const Clip = ({ src, poster, width, height, label }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || prefersReducedMotion()) return;
    // Autoplay can still be refused (low power mode); the poster then stands in.
    v.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <ClipWrap>
      <Video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      />
      <Toggle type="button" onClick={toggle}>
        {playing ? "Pause recording" : "Play recording"}
      </Toggle>
    </ClipWrap>
  );
};

const ClipWrap = styled.div``;
/* Matches ShotImg, so a clip and a screenshot sit together without a seam. */
const Video = styled.video`
  display: block;
  width: 100%;
  height: auto;
  ${frame}
  background: rgba(40, 40, 40, 0.025);
`;
const Toggle = styled.button`
  display: block;
  margin-top: 0.75rem;
  padding: 0;
  border: 0;
  background: none;
  font-size: 14px;
  color: ${INK};
  text-decoration: underline;
  text-decoration-color: ${WARM};
  text-underline-offset: 4px;
  cursor: pointer;
  &:hover {
    color: ${WARM};
  }
  &:focus-visible {
    outline: 2px solid ${WARM};
    outline-offset: 3px;
  }
`;
