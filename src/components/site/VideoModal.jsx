import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/*
  Full-screen video lightbox. Opens with autoplay (with sound, since the
  user clicked to open it), closes on Esc, backdrop click or the X button,
  pauses smooth scrolling while open and returns focus to the trigger.
*/
export default function VideoModal({ open, onClose, src, poster, title = "Video" }) {
  const videoRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocused = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    lastFocused.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (window.__lenis) window.__lenis.stop();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    // Start playback; if the browser blocks sound, fall back to muted autoplay.
    const v = videoRef.current;
    if (v) {
      v.currentTime = 0;
      const p = v.play();
      if (p && p.catch) {
        p.catch(() => {
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    }
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) window.__lenis.start();
      if (videoRef.current) videoRef.current.pause();
      lastFocused.current?.focus?.();
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="video-modal"
          data-testid="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(6,6,7,0.88)] p-4 backdrop-blur-md sm:p-10"
        >
          <button
            ref={closeRef}
            type="button"
            data-testid="video-modal-close"
            onClick={onClose}
            aria-label="Close video"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--paper)] transition-colors duration-200 hover:bg-[var(--paper)] hover:text-[var(--ink)] sm:right-8 sm:top-8"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1200px] overflow-hidden rounded-lg border border-[var(--line)] bg-black shadow-2xl"
          >
            <video
              ref={videoRef}
              data-testid="video-modal-player"
              src={src}
              poster={poster}
              controls
              playsInline
              preload="metadata"
              className="block aspect-video h-auto max-h-[80vh] w-full bg-black"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
