"use client";
import { YtSeriesPage } from "@/components/YtSeriesPage";
import { ARABIC_YT_SERIES } from "@/lib/khilafa";

export default function ArabicYtPage() {
  return <YtSeriesPage series={ARABIC_YT_SERIES} />;
}
