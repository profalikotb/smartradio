"use client";
import { YtSeriesPage } from "@/components/YtSeriesPage";
import { KELMETEEN_YT_SERIES } from "@/lib/khilafa";

export default function KelmeteenYtPage() {
  return <YtSeriesPage series={KELMETEEN_YT_SERIES} />;
}
