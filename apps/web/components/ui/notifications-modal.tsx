"use client";
import { Bell } from "lucide-react";
import React, { useEffect, useRef } from "react";

interface NotificationsModalProps {
  open: boolean;
  onclose: () => void;
  triggerref?: React.RefObject<HTMLElement | null>;
}

export const NotificationsModal = ({
  open,
  onclose,
  triggerref,
}: NotificationsModalProps) => {
  const modalref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlemousedown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        modalref.current &&
        !modalref.current.contains(target) &&
        !(triggerref?.current && triggerref.current.contains(target))
      ) {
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
  }, [open, onclose, triggerref]);

  if (!open) return null;

  return (
    <div
      ref={modalref}
      className="absolute left-full bottom-0 ml-3 z-50 w-72 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-3 shadow-xl"
    >
      <p className="text-sm font-medium pb-2">notifications</p>
      <div className="flex flex-col items-center justify-center py-8 text-center text-neutral-400 dark:text-neutral-500">
        <Bell size={22} strokeWidth={1.5} className="mb-2" />
        <p className="text-xs">no notifications yet</p>
      </div>
    </div>
  );
};

