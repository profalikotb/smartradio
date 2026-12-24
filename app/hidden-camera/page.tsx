"use client";
import { YtSeriesPage } from "@/components/YtSeriesPage";
import { IMAM_CAMERA_SERIES } from "@/lib/khilafa";

export default function HiddenCameraPage() {
  return <YtSeriesPage series={IMAM_CAMERA_SERIES} />;
}
