"use client";

import { useEffect } from "react";
import { StatusStateView } from "@/components/sections/status-state-view";

function extractDigest(error: unknown): string | undefined {
  if (
    error instanceof Error &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.trim()
  ) {
    return error.digest.trim();
  }
  return undefined;
}

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusStateView
      variant="error"
      badge="Kendala sementara"
      title="Halaman gagal dimuat."
      description="Terjadi gangguan sementara saat menampilkan halaman ini. Muat ulang halaman atau kembali ke beranda untuk melanjutkan."
      digest={extractDigest(error)}
      onRetry={() => retry()}
    />
  );
}
