"use client";

import { lazy, Suspense, useState } from "react";
import { SceneBoundary } from "@/features/toys/scene/SceneBoundary";
import { supportsWebGL } from "@/features/toys/scene/supportsWebGL";
import type { ToyModelProps } from "@/features/toys/scene/ToyModel";
import styles from "@/features/toys/scene/ToyViewer.module.css";
import { useIsClient } from "@/features/toys/scene/useIsClient";

const ToyScene = lazy(() => import("@/features/toys/scene/ToyScene"));

interface ToyViewerProps extends ToyModelProps {
  description: string;
  loading: string;
  unavailable: string;
}

function ToyStage({ description, loading, unavailable, ...model }: ToyViewerProps) {
  const [canDraw] = useState(supportsWebGL);

  const inWords = (
    <div className={styles.message}>
      <p>{unavailable}</p>
      <p>{description}</p>
    </div>
  );

  if (!canDraw) return inWords;

  return (
    <SceneBoundary fallback={inWords}>
      <Suspense fallback={<p className={styles.message}>{loading}</p>}>
        <div className={styles.scene} role="img" aria-label={description}>
          <ToyScene {...model} />
        </div>
      </Suspense>
    </SceneBoundary>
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
