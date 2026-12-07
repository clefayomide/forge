'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * An object URL for each file, to show images before they're uploaded.
 * A file keeps its URL while it stays chosen, so other changes don't reload
 * its image; URLs are revoked when their file is removed and on unmount, so
 * the browser can free the memory they hold.
 */
export function usePreviews(files: File[]): ReadonlyMap<File, string> {
  const cache = useRef<Map<File, string>>(new Map());
  const [urls, setUrls] = useState<ReadonlyMap<File, string>>(new Map());

  useEffect(() => {
    const previous = cache.current;
    const next = new Map(
      files.map(
        (file) =>
          [file, previous.get(file) ?? URL.createObjectURL(file)] as const,
      ),
    );
    for (const [file, url] of previous) {
      if (!next.has(file)) URL.revokeObjectURL(url);
    }
    cache.current = next;
    setUrls(next);
  }, [files]);

  useEffect(
    () => () => {
      for (const url of cache.current.values()) URL.revokeObjectURL(url);
      cache.current = new Map();
    },
    [],
  );

  return urls;
}
