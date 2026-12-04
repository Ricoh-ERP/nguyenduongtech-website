"use client";

import ErrorState from "@/src/components/errors/ErrorState";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorState code="500" onRetry={reset} fullViewport />;
}
