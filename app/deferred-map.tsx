"use client";

import { useState } from "react";

type DeferredMapProps = {
  src: string;
  title: string;
};

export default function DeferredMap({ src, title }: DeferredMapProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  if (!isLoaded) {
    return (
      <div className="deferred-map">
        <button type="button" onClick={() => setIsLoaded(true)}>
          Load interactive map
        </button>
      </div>
    );
  }

  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
