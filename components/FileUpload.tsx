"use client";
// components/FileUpload.tsx
// Production-grade file upload component.
// Supports: drag-and-drop, click to browse, file preview, removal, error states.

import React, { useRef, useState, useCallback } from "react";
import { Upload, X, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UploadedFile {
  file: File;
  preview: string;   // object URL for images, empty for PDFs
  status: "pending" | "uploading" | "done" | "error";
  error?: string;
}

interface FileUploadProps {
  label: string;
  accept?: string;                    // e.g. ".pdf,.jpg,.png"
  maxSizeMB?: number;
  multiple?: boolean;
  value: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  hint?: string;
}

const DEFAULT_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp";
const ALLOWED_TYPES  = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

export default function FileUpload({
  label,
  accept = DEFAULT_ACCEPT,
  maxSizeMB = 10,
  multiple = false,
  value,
  onChange,
  hint,
}: FileUploadProps) {
  const inputRef           = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError]      = useState("");

  const validate = (file: File): string | null => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return `"${file.name}" is not allowed. Use PDF, JPG or PNG.`;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      return `"${file.name}" exceeds the ${maxSizeMB}MB limit.`;
    }
    return null;
  };

  const addFiles = useCallback((incoming: FileList | null) => {
    if (!incoming) return;
    setError("");

    const newFiles: UploadedFile[] = [];

    Array.from(incoming).forEach((file) => {
      const err = validate(file);
      if (err) { setError(err); return; }

      // Prevent duplicates by name+size
      const dup = value.some(f => f.file.name === file.name && f.file.size === file.size);
      if (dup) return;

      newFiles.push({
        file,
        preview: file.type.startsWith("image/") ? URL.createObjectURL(file) : "",
        status: "pending",
      });
    });

    if (newFiles.length > 0) {
      onChange(multiple ? [...value, ...newFiles] : [newFiles[0]!]);
    }
  }, [value, onChange, multiple, maxSizeMB]);

  const removeFile = (index: number) => {
    const updated = [...value];
    if (updated[index]?.preview) URL.revokeObjectURL(updated[index]!.preview);
    updated.splice(index, 1);
    onChange(updated);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const hasFiles = value.length > 0;

  return (
    <div className="w-full">
      {/* Label */}
      <label className="mb-1.5 block text-xs font-semibold text-[var(--foreground)]">
        {label}
      </label>

      {/* Drop zone — only show when no file selected (for single) or always for multiple */}
      {(multiple || !hasFiles) && (
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-8 text-center transition-all",
            dragging
              ? "border-[var(--primary)] bg-[var(--primary)]/5"
              : "border-[var(--border)] bg-[var(--muted)] hover:border-[var(--primary)]/50 hover:bg-[var(--primary)]/5"
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
            <Upload size={20} className="text-[var(--primary)]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--foreground)]">
              {dragging ? "Drop file here" : "Click to upload or drag & drop"}
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">
              {hint ?? `PDF, JPG, PNG up to ${maxSizeMB}MB`}
            </p>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
            // Reset so same file can be re-selected
            onClick={(e) => { (e.target as HTMLInputElement).value = ""; }}
          />
        </div>
      )}

      {/* Error message */}
      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-rose-600">
          <AlertCircle size={12} />
          {error}
        </div>
      )}

      {/* File list */}
      {hasFiles && (
        <ul className={cn("flex flex-col gap-2", !multiple && "mt-3")}>
          {value.map((f, i) => (
            <li key={`${f.file.name}-${i}`}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3">
              {/* Thumbnail or icon */}
              {f.preview ? (
                <img src={f.preview} alt={f.file.name}
                  className="h-10 w-10 shrink-0 rounded-lg object-cover border border-[var(--border)]" />
              ) : (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                  <FileText size={18} />
                </div>
              )}

              {/* Name + size */}
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium">{f.file.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{formatSize(f.file.size)}</p>
              </div>

              {/* Status */}
              {f.status === "done" && (
                <CheckCircle2 size={16} className="shrink-0 text-emerald-500" />
              )}
              {f.status === "error" && (
                <AlertCircle size={16} className="shrink-0 text-rose-500" />
              )}
              {f.status === "uploading" && (
                <span className="h-4 w-4 shrink-0 rounded-full border-2 border-[var(--primary)]/30 border-t-[var(--primary)] animate-spin" />
              )}

              {/* Remove button */}
              {f.status !== "uploading" && (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                  className="shrink-0 rounded-lg p-1 text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-rose-600 transition-colors"
                  aria-label="Remove file"
                >
                  <X size={14} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
