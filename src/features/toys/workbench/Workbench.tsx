"use client";

import { useState } from "react";
import type { PlacedPiece } from "@/features/toys/placePiece";
import { ToyViewer } from "@/features/toys/scene/ToyViewer";
import styles from "@/features/toys/workbench/Workbench.module.css";

export interface WorkbenchToy {
  name: string;
  description: string;
  pieces: readonly PlacedPiece[];
}

interface WorkbenchProps {
  toys: readonly [WorkbenchToy, ...WorkbenchToy[]];
  messages: {
    choose: string;
    turn: string;
    touch: string;
    loading: string;
    unavailable: string;
  };
}

export function Workbench({ toys, messages }: WorkbenchProps) {
  const [position, setPosition] = useState(0);
  const [turn, setTurn] = useState(0);
  const [touches, setTouches] = useState(0);

  const selected = toys[position] ?? toys[0];
  const touch = () => setTouches((count) => count + 1);

  return (
    <div className={styles.workbench}>
      <fieldset className={styles.choices}>
        <legend>{messages.choose}</legend>
        {toys.map((toy, index) => (
          <label key={toy.name} className={styles.choice}>
            <input
              type="radio"
              name="toy"
              checked={index === position}
              onChange={() => setPosition(index)}
            />
            {toy.name}
          </label>
        ))}
      </fieldset>
      <ToyViewer
        pieces={selected.pieces}
        description={selected.description}
        turn={turn}
        touches={touches}
        onTouch={touch}
        loading={messages.loading}
        unavailable={messages.unavailable}
      />
      <div className={styles.controls}>
        <button type="button" className={styles.touch} onClick={touch}>
          {messages.touch}
        </button>
        <label className={styles.turn}>
          {messages.turn}
          <input
            type="range"
            min={-180}
            max={180}
            value={turn}
            onChange={(event) => setTurn(event.target.valueAsNumber)}
          />
        </label>
      </div>
    </div>
  );
}
