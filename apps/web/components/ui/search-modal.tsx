"use client";
import { Search } from "lucide-react";
import React, { useEffect, useRef } from "react";

interface SearchModalProps {
  open: boolean;
  onclose: () => void;
}

export const SearchModal = ({ open, onclose }: SearchModalProps) => {
  const modalref = useRef<HTMLDivElement>(null);
  const inputref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    inputref.current?.focus();

    const handlemousedown = (e: MouseEvent) => {
      if (modalref.current && !modalref.current.contains(e.target as Node)) {
        onclose();
      }
    };

    const handlekeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onclose();
      }
    };

    document.addEventListener("mousedown", handlemousedown);
    document.addEventListener("keydown", handlekeydown);

    return () => {
      document.removeEventListener("mousedown", handlemousedown);
      document.removeEventListener("keydown", handlekeydown);
    };
  }, [open, onclose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4">
      <div
        ref={modalref}
        className="w-full max-w-md rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 shadow-2xl"
      >
        <div className="flex items-center gap-3 px-2 py-1">
          <Search size={18} className="text-neutral-500 shrink-0" />
          <input
            ref={inputref}
            type="text"
            placeholder="search..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400 dark:text-white"
          />
        </div>
      </div>
    </div>
  );
};

