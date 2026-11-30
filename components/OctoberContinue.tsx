"use client";
import { CollectionContinue } from "./collection/CollectionContinue";

/** Kept for existing imports. */
export function OctoberContinue({ compact = false }: { compact?: boolean }) {
  return <CollectionContinue slug="october" compact={compact} />;
}
