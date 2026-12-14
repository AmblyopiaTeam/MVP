import type { RefObject } from "react";
import { Card } from "../ui";

export function CameraMonitor({
  videoRef,
  error,
}: {
  videoRef: RefObject<HTMLVideoElement>;
  error?: string;
}) {
  return (
    <Card className="overflow-hidden bg-slate-900">
      <video
        ref={videoRef}
        muted
        playsInline
        className="aspect-video w-full object-cover"
      />
      {error && <p className="p-3 text-sm text-rose-200">{error}</p>}
    </Card>
  );
}
