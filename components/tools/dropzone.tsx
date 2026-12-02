"use client";

import * as React from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";
import { PrivacyBadge } from "@/components/privacy-badge";
import { useT, useLocale } from "@/components/i18n/locale-provider";

const FORMAT_LABELS: Record<string, string> = {
  "image/jpeg": "JPG / JPEG",
  "image/png": "PNG",
  "image/webp": "WebP",
  "image/avif": "AVIF",
  "image/gif": "GIF",
  "video/mp4": "MP4",
  "video/quicktime": "MOV",
  "video/webm": "WebM",
  "video/x-matroska": "MKV",
  "video/x-msvideo": "AVI",
};

/**
 * Accessible drag-and-drop + click-to-browse + paste dropzone. Calls onFiles
 * with the selected File list. Keyboard operable (Enter/Space) and announces
 * its drag state visually.
 */
export function Dropzone({
  accept,
  multiple = true,
  onFiles,
  disabled,
  hint,
  className,
}: {
  accept: string[];
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  disabled?: boolean;
  hint?: React.ReactNode;
  className?: string;
}) {
  const t = useT();
  const locale = useLocale();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = React.useState(false);
  const acceptAttr = accept.join(",");
  const hintId = React.useId();
  const formats = accept.map((mime) => FORMAT_LABELS[mime]).filter(Boolean);
  const dropHint =
    hint ??
    (formats.length
      ? t("controls.inputFormats", { formats: formats.join(", ") })
      : t("tool.dropHintDefault"));

  const handleSelected = React.useCallback(
    (list: FileList | null) => {
      if (disabled || !list?.length) return;
      onFiles(Array.from(list));
    },
    [disabled, onFiles],
  );

  function onDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    handleSelected(e.dataTransfer.files);
  }

  // Paste-from-clipboard support while the dropzone is on the page.
  React.useEffect(() => {
    function onPaste(e: ClipboardEvent) {
      if (disabled) return;
      const files = e.clipboardData?.files;
      if (files && files.length) {
        e.preventDefault();
        handleSelected(files);
      }
    }
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [disabled, handleSelected]);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={className}
    >
      <input
        ref={inputRef}
        type="file"
        accept={acceptAttr}
        multiple={multiple}
        disabled={disabled}
        hidden
        onChange={(e) => {
          handleSelected(e.target.files);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        disabled={disabled}
        aria-label={t("tool.dropAria")}
        aria-describedby={hintId}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          dragging
            ? "border-brand bg-brand/5"
            : "border-border enabled:hover:border-brand/50 enabled:hover:bg-muted/40",
          "enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
        )}
      >
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand transition-transform",
            dragging && "scale-110",
          )}
        >
          <UploadCloud className="size-6" aria-hidden="true" />
        </span>
        <span>
          <span className="block text-base font-medium">
            {dragging ? t("tool.dropActive") : t("tool.dropTitle")}
          </span>
          <span id={hintId} className="mt-1 block text-sm text-muted-foreground">
            {dropHint}
          </span>
        </span>
        <PrivacyBadge variant="inline" className="mt-1" locale={locale} />
      </button>
    </div>
  );
}
