"use client";

import BlurText from "@/components/BlurText";
import { profile } from "@/data/profile";

export function HeroHeadlineMotion() {
  return (
    <BlurText
      text={profile.headline}
      animateBy="words"
      direction="bottom"
      trigger="load"
      effect="blur"
      blur={6}
      distance={16}
      delay={55}
      stepDuration={0.28}
      loop={false}
      className="gap-y-0"
    />
  );
}
