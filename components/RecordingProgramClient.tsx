"use client";

import React from "react";
import { AdvertisementBanner } from "@/components/AdvertisementBanner";
import { IframeBannerAd } from "@/components/IframeBannerAd";
import { NativeAdBanner } from "@/components/NativeAdBanner";
import { PayoutProof } from "@/components/PayoutProof";

export function RecordingProgramClient() {
  return (
    <div className="space-y-6">
      <IframeBannerAd />

      <AdvertisementBanner
        position="recording_program_top"
        showPlaceholder
        placeholderTitle="Reach Verified Kenyan Earners"
        placeholderSubtitle="Promote your product or service to active WingPoll members on the Recording Program page."
        placeholderFormat="Top Banner"
      />

      <AdvertisementBanner
        position="recording_program_bottom"
        showPlaceholder
        placeholderTitle="Reach Verified Kenyan Earners"
        placeholderSubtitle="Promote your product or service to active WingPoll members on the Recording Program page."
        placeholderFormat="Bottom Banner"
      />

      <NativeAdBanner />

      <PayoutProof />
    </div>
  );
}
