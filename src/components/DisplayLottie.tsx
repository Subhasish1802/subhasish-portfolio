"use client";

import { Lottie } from "lottie-react";

export function DisplayLottie({
  animationData,
}: {
  animationData: unknown;
}) {
  return (
    <Lottie
      src={animationData as Record<string, unknown>}
      className="h-[320px] w-full sm:h-[400px]"
      loop
      autoplay
    />
  );
}
