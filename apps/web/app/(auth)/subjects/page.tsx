
"use client";
import { getonboardingdata, saveonboardingdata } from "@/lib/onboarding";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState, useEffect } from "react";

const Subjects = () => {
  const [selectedsubjects, setselectedsubjects] = useState<string[]>([]);
  const [isjunior, setisjunior] = useState<boolean | null>(null);
  const loader = useTopLoader();
  const router = useRouter();

  const juniorsubjects = [
    "english studies",
    "mathematics",
    "nigerian languages (hausa, igbo, or yoruba)",
    "intermediate science",
    "physical and health education",
    "digital technologies",
    "christian religious studies",
    "islamic studies",
    "nigerian history",
    "social and citizenship studies",
    "cultural and creative arts",
    "solar photovoltaic installation and maintenance",
    "fashion design and garment making",
    "livestock farming",
    "beauty and cosmetology",
    "computer hardware and gsm repairs",
    "horticulture and crop production",
    "french",
    "arabic",
  ];

  const seniorsubjects = [
    // core and compulsory subjects
    "english language",
    "general mathematics",
    "citizenship and heritage studies",
    "digital technologies",

    // sciences
    "biology",
    "chemistry",
    "physics",
    "agriculture",
    "further mathematics",
    "physical education",
    "health education",
    "food and nutrition",
    "geography",
    "technical drawing",

    // humanities
    "nigerian history",
    "government",
    "christian religious studies",
    "islamic studies",
    "nigerian languages (hausa, igbo, or yoruba)",
    "french",
    "arabic",
    "visual arts",
    "music",
    "english literature",
    "home management",
    "catering craft",

    // business
    "accounting",
    "commerce",
    "marketing",
    "economics",

    // trade subjects
    "solar photovoltaic installation and maintenance",
    "fashion design and garment making",
    "livestock farming",
    "beauty and cosmetology",
    "computer hardware and gsm repairs",
    "horticulture and crop production",
  ];

  const subjects = isjunior === null
    ? []
    : isjunior
      ? juniorsubjects
      : seniorsubjects;

  useEffect(() => {
    const current = getonboardingdata();
    const currentlevel = current.academicinformation?.currentlevel ?? "";

    const junior = ["jss_1", "jss_2", "jss_3"].includes(currentlevel);

    setisjunior(junior);

    const savedsubjects = current.subjects?.selectedsubjects ?? [];
    const allowedsubjects = junior ? juniorsubjects : seniorsubjects;

    setselectedsubjects(
      savedsubjects.filter((subject: string) =>
        allowedsubjects.includes(subject)
      )
    );
  }, []);

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          subjects
        </h1>

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => {
            e.preventDefault();

            const current = getonboardingdata();

            saveonboardingdata({
              ...current,
              subjects: {
                selectedsubjects,
              },
            });

            loader.start();
            router.push("/home");
          }}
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
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
            disabled={isjunior === null}
          >
            <p className="">next</p>
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => router.push("/examination-goals")}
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
