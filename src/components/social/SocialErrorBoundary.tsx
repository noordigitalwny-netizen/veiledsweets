"use client";

import { Component, type ReactNode } from "react";

/** If anything inside the live feed throws while rendering, show the fallback instead. */
export class SocialErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.warn("[SocialShowcase] Feed crashed, showing fallback.", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
