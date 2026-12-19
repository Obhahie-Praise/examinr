"use client";

import { FileDropZone } from "@/components/ui/file-drop-zone";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { uploadFiles } from "@/lib/uploadthing";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const bugcategories = [
  { label: "bug", value: "bug" },
  { label: "content issue", value: "content issue" },
  { label: "suggestion", value: "suggestion" },
  { label: "other", value: "other" },
];

const blurtransition = {
  initial: { opacity: 0, filter: "blur(8px)", y: 8 },
  animate: { opacity: 1, filter: "blur(0px)", y: 0 },
  exit: { opacity: 0, filter: "blur(8px)", y: -8 },
  transition: { duration: 0.25, ease: "easeOut" as const },
};

const ReportBug = () => {
  const [category, setcategory] = useState("");
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [pageurl, setpageurl] = useState("");
  const [screenshots, setscreenshots] = useState<string[]>([]);
  const [uploading, setuploading] = useState(false);
  const [submitting, setsubmitting] = useState(false);
  const [submitted, setsubmitted] = useState(false);
  const [error, seterror] = useState("");

  const router = useRouter();

  const handlereset = () => {
    setcategory("");
    settitle("");
    setdescription("");
    setpageurl("");
    setscreenshots([]);
    seterror("");
    setsubmitted(false);
  };

  const handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    seterror("");

    if (!category) {
      seterror("please select a bug category.");
      return;
    }

    if (!title.trim()) {
      seterror("please enter a short title.");
      return;
    }

    if (!description.trim()) {
      seterror("please describe the problem.");
      return;
    }

    if (uploading) {
      seterror("please wait for screenshots to finish uploading.");
      return;
    }

    setsubmitting(true);

    try {
      const browserinfo =
        typeof window !== "undefined"
          ? `${navigator.userAgent} | ${window.innerWidth}x${window.innerHeight}`
          : "";

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/bug-reports`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            category,
            title: title.trim(),
            description: description.trim(),
            page_url: pageurl.trim(),
            screenshots,
            browser_info: browserinfo,
          }),
        }
      );

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          message?: string;
        } | null;
        seterror(data?.message ?? "failed to submit bug report.");
        return;
      }

      setsubmitted(true);
    } catch {
      seterror("network error while submitting report. please try again.");
    } finally {
      setsubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              {...blurtransition}
              className="flex flex-col items-center text-center py-10"
            >
              <CheckCircle2
                size={72}
                strokeWidth={1.6}
                className="text-emerald-500 mb-5"
              />
              <h3 className="text-3xl font-semibold tracking-tight pb-2">
                successfully reported
              </h3>
              <p className="font-medium tracking-tight text-neutral-500 pb-8">
                thanks for letting us know, we&apos;ll look into it soon
              </p>
              <div className="flex items-center gap-3 w-full">
                <button
                  type="button"
                  onClick={handlereset}
                  className="flex-1 cursor-pointer rounded-full border border-neutral-300 dark:border-neutral-800 py-3 px-4 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                >
                  report another bug
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/dashboard")}
                  className="flex-1 cursor-pointer rounded-full bg-blue-500 hover:bg-blue-600 py-3 px-4 text-sm font-medium text-white shadow-xl transition-all"
                >
                  continue to app
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="form" {...blurtransition}>
              <div className="pb-6">
                <h3 className="text-3xl font-semibold tracking-tight">
                  report a bug
                </h3>
                <p className="font-medium tracking-tight text-neutral-500">
                  tell us what went wrong and we&apos;ll fix it up in a jiffy
                </p>
              </div>

              {error && (
                <p className="text-sm font-medium text-rose-500 pb-4">
                  {error}
                </p>
              )}

              <form onSubmit={handlesubmit} className="flex flex-col gap-5">
                <Select
                  items={bugcategories}
                  value={category}
                  onValueChange={(value) => {
                    setcategory(value ?? "");
                    if (error) seterror("");
                  }}
                >
                  <SelectTrigger
                    aria-label="bug category"
                    className="min-w-full py-3"
                  >
                    <SelectValue placeholder="bug category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {bugcategories.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <FloatingLabelInput
                  label="short title"
                  defaultValue=""
                  type="text"
                  value={title}
                  onChange={(value) => {
                    settitle(value);
                    if (error) seterror("");
                  }}
                  clearable={false}
                  helperText=""
                />

                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setdescription(e.target.value);
                    if (error) seterror("");
                  }}
                  placeholder="describe the problem"
                  className="w-full rounded-3xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-[#0A0A0A] px-6 py-4 text-sm font-medium text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 hover:border-neutral-400 dark:hover:border-neutral-700 focus:border-neutral-900 dark:focus:border-white focus:outline-none transition-all resize-none"
                />

                <FileDropZone
                  accept="image/*"
                  multiple={true}
                  showSamples={false}
                  className="min-w-full"
                  purpose="screenshots"
                  value={screenshots}
                  onRemove={(_url, idx) => {
                    setscreenshots((prev) => prev.filter((_, i) => i !== idx));
                  }}
                  onReplace={async (idx, files) => {
                    setuploading(true);
                    try {
                      const uploaded = await uploadFiles("bugScreenshot", {
                        files: files.slice(0, 1),
                      });
                      const first = uploaded[0];
                      if (first) {
                        const url = first.ufsUrl ?? first.url;
                        setscreenshots((prev) =>
                          prev.map((item, i) => (i === idx ? url : item))
                        );
                      }
                    } finally {
                      setuploading(false);
                    }
                  }}
                  onUpload={async (files, onProgress, signal) => {
                    setuploading(true);
                    try {
                      const uploaded = await uploadFiles("bugScreenshot", {
                        files,
                        signal,
                        onUploadProgress: ({ file, progress }) => {
                          onProgress(Math.round((file.size * progress) / 100));
                        },
                      });
                      const urls = uploaded.map((f) => f.ufsUrl ?? f.url);
                      setscreenshots((prev) => [...prev, ...urls]);
                    } finally {
                      setuploading(false);
                    }
                  }}
                />

                <FloatingLabelInput
                  label="where did it happen"
                  defaultValue=""
                  type="text"
                  value={pageurl}
                  onChange={(value) => {
                    setpageurl(value);
                    if (error) seterror("");
                  }}
                  clearable={false}
                  helperText=""
                />

                <button
                  type="submit"
                  disabled={submitting || uploading}
                  className="cursor-pointer flex items-center justify-center gap-2 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting && <Loader2 size={18} className="animate-spin" />}
                  <span>{submitting ? "submitting..." : "submit report"}</span>
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ReportBug;
