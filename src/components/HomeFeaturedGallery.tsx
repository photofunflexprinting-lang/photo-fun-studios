"use client";

import React from "react";
import { PortfolioGallery } from "./PortfolioGallery";
import type { PortfolioPhoto } from "@/data/portfolio";

interface HomeFeaturedGalleryProps {
  photos: PortfolioPhoto[];
}

export function HomeFeaturedGallery({ photos }: HomeFeaturedGalleryProps) {
  return <PortfolioGallery photos={photos} showFilters={false} />;
}
