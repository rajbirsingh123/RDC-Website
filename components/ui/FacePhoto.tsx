"use client";

import type { CSSProperties, PointerEvent } from "react";
import type { PersonPhoto } from "@/data/people";

/** Photo of people that leans towards the visitor's cursor and zooms in on the faces. */
export function FacePhoto({ photo }: { photo: PersonPhoto }) {
  const follow = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== "mouse") return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    element.style.setProperty("--face-x", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    element.style.setProperty("--face-y", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  };
  const rest = (event: PointerEvent<HTMLSpanElement>) => {
    event.currentTarget.style.removeProperty("--face-x");
    event.currentTarget.style.removeProperty("--face-y");
  };

  return (
    <span className="face-photo" onPointerMove={follow} onPointerLeave={rest} style={{ "--face-focus": photo.focus } as CSSProperties}>
      <span>
        <img src={photo.src} alt={photo.alt} width={1200} height={900} loading="lazy" />
      </span>
    </span>
  );
}
