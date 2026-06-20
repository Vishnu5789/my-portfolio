"use client";

export function MeshGradient() {
  return (
    <div
      className="mesh-gradient-root fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="mesh-blob mesh-blob-1" />
      <div className="mesh-blob mesh-blob-2" />
      <div className="mesh-blob mesh-blob-3" />
      <div className="absolute inset-0 grid-bg" />
    </div>
  );
}
