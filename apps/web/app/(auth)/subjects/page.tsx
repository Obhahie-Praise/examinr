
"use client";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState } from "react";

const Subjects = () => {
  const [selectedsubjects, setselectedsubjects] = useState<string[]>([]);
  const loader = useTopLoader();
  const router = useRouter();

  const subjects = [
    // junior and senior core subjects
    "english language",
    "mathematics",
    "civic education",
    "basic science",
    "basic technology",
    "social studies",
    "physical and health education",
    "digital technologies",
    "business studies",
    "cultural and creative arts",
    "history",
    "security education",

    // sciences
    "biology",
    "chemistry",
    "physics",
    "further mathematics",
    "agricultural science",
    "computer studies",
    "data processing",
    "health education",

    // commercial subjects
    "economics",
    "commerce",
    "financial accounting",
    "marketing",
    "insurance",
    "office practice",
    "store management",

    // humanities and languages
    "government",
    "geography",
    "literature in english",
    "christian religious studies",
    "islamic religious studies",
    "french",
    "nigerian languages",
    "arabic",

    // vocational and technical subjects
    "technical drawing",
    "auto mechanics",
    "basic electricity",
    "electronics",
    "building construction",
    "metalwork",
    "woodwork",
    "home economics",
    "food and nutrition",
    "home management",
    "clothing and textiles",
    "animal husbandry",
    "fisheries",
    "entrepreneurship",
    "catering craft",
    "visual arts",
    "music",
    "photography",
    "dyeing and bleaching",
    "printing craft",
  ];

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          examination goals
        </h1>

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              className="h-14 px-6 rounded-full border bg-border dark:bg-neutral-900 font-medium text-neutral-700 dark:text-neutral-400"
            >
              select subjects
            </button>

            {subjects.map((subject) => {
              const isselected = selectedsubjects.includes(subject);

              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => {
                    setselectedsubjects((current) =>
                      current.includes(subject)
                        ? current.filter((item) => item !== subject)
                        : [...current, subject]
                    );
                  }}
                  className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${
                    isselected
                      ? "bg-blue-500 text-white hover:bg-blue-400"
                      : "text-black hover:bg-border/40"
                  }`}
                >
                  {subject}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              loader.start();
              router.push("/academic-information");
            }}
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => router.push("/academic-information")}
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full border border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 transition-all text-neutral-400 hover:text-black dark:hover:text-white w-full`}
            type="button"
          >
            <ArrowLeft size={20} />
            <p className="">prev</p>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Subjects;
