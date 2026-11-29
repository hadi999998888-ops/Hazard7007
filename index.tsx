import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [src, setSrc] = useState("/console.html");

  useEffect(() => {
    const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
    setSrc(`${prefix}/console.html`);
  }, []);

  return (
    <iframe
      title="Hazard 7007"
      src={src}
      allow="microphone; autoplay"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
        background: "#07080a",
      }}
    />
  );
}
