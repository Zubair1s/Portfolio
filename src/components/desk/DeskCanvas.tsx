"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";

// three.js touches window/document, so the scene only ever renders in the browser,
// and its code loads as a separate chunk after the page HTML.
const Scene = dynamic(() => import("./Scene"), { ssr: false });

/** If WebGL fails at runtime, fall back to the painted desk and show the page. */
class DeskBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("3D desk disabled:", error);
    document.documentElement.classList.remove("intro");
    document.documentElement.classList.add("no-3d");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function DeskCanvas() {
  return (
    <DeskBoundary>
      <Scene />
    </DeskBoundary>
  );
}
