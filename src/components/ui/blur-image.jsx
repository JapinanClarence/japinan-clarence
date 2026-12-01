import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Blur-up lazy loader for an image.
 *
 * While the full-size image is downloading, a tiny inline `placeholder`
 * (a base64 data URI, so it's available instantly) is shown scaled up and
 * blurred. Once the real image has loaded it fades in and sharpens from blur
 * to crisp, cross-fading over the placeholder.
 *
 * `width` / `height` are the full image's natural dimensions. They reserve
 * the correct aspect ratio up front so the layout doesn't jump when the image
 * arrives. Size the component through `className` (e.g. `h-full`); the width
 * follows from the aspect ratio.
 *
 * Without a `placeholder` it falls back to a soft pulsing block, then the same
 * blur-to-sharp reveal.
 *
 * <BlurImage
 *   src={photo}
 *   alt="Me"
 *   placeholder={tiny}
 *   width={1346}
 *   height={1346}
 *   className="h-64"
 * />
 */
export function BlurImage({
  src,
  alt,
  placeholder,
  width,
  height,
  className,
  imgClassName,
  ...props
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // The image may already be in the browser cache and finish loading before
  // React attaches `onLoad`, so check `complete` once on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  return (
    <div
      className={cn("relative", className)}
      style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
    >
      {placeholder ? (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          draggable={false}
          className={cn(
            "absolute inset-0 h-full w-full scale-105 blur-2xl",
            "transition-opacity duration-700 ease-out",
            loaded ? "opacity-0" : "opacity-100",
            imgClassName
          )}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 rounded-full bg-primary/10 blur-2xl",
            "transition-opacity duration-700 ease-out",
            loaded ? "opacity-0" : "opacity-100 animate-pulse"
          )}
        />
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        draggable={false}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "absolute inset-0 h-full w-full",
          "transition-[filter,opacity,transform] duration-700 ease-out",
          loaded ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-xl scale-[1.02]",
          imgClassName
        )}
        {...props}
      />
    </div>
  );
}
