"use client";

import { lazy, Suspense, useState } from "react";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { supportsWebGL } from "@/features/toys/scene/supportsWebGL";
import styles from "@/features/toys/scene/ToyViewer.module.css";
import { useIsClient } from "@/features/toys/scene/useIsClient";

const ToyScene = lazy(() => import("@/features/toys/scene/ToyScene"));

interface ToyViewerProps {
  pieces: readonly PlacedPiece[];
  description: string;
  loading: string;
  unavailable: string;
}

function ToyStage({ pieces, description, loading, unavailable }: ToyViewerProps) {
  const [canDraw] = useState(supportsWebGL);

  if (!canDraw) {
    return (
      <div className={styles.message}>
        <p>{unavailable}</p>
        <p>{description}</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<p className={styles.message}>{loading}</p>}>
      <div className={styles.scene} role="img" aria-label={description}>
        <ToyScene pieces={pieces} />
      </div>
    </Suspense>
  );
}

export function ToyViewer(props: ToyViewerProps) {
  const isClient = useIsClient();

  return (
    <div className={styles.stage}>
      {isClient ? (
        <ToyStage {...props} />
      ) : (
        <p className={styles.message}>{props.loading}</p>
      )}
    </div>
  );
}
