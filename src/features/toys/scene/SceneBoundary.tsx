import { Component, type ReactNode } from "react";

interface SceneBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface SceneBoundaryState {
  hasFailed: boolean;
}

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  override state: SceneBoundaryState = { hasFailed: false };

  static getDerivedStateFromError(): SceneBoundaryState {
    return { hasFailed: true };
  }

  override render() {
    return this.state.hasFailed ? this.props.fallback : this.props.children;
  }
}
