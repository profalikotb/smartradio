"use client";
import { YtSeriesPage } from "@/components/YtSeriesPage";
import { PLAYS_YT_SERIES } from "@/lib/khilafa";

export default function PlaysYtPage() {
  return <YtSeriesPage series={PLAYS_YT_SERIES} />;
}
