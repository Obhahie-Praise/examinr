"use client";
import {
  clearonboardingdata,
  getonboardingdata,
  saveonboardingdata,
} from "@/lib/onboarding";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState, useEffect } from "react";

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

const jambsubjects = [
  "english language",
  "general mathematics",
  "digital technologies",
  "biology",
  "chemistry",
  "physics",
  "agriculture",
  "physical education",
  "geography",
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
  "accounting",
  "commerce",
  "economics",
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

const Subjects = () => {
  const [selectedsubjects, setselectedsubjects] = useState<string[]>([]);
  const [availablesubjects, setavailablesubjects] = useState<string[] | null>(null);
  const [error, seterror] = useState("");
  const [submitting, setsubmitting] = useState(false);
  const [hydrated, sethydrated] = useState(false);

  const loader = useTopLoader();
  const router = useRouter();

  useEffect(() => {
    const current = getonboardingdata();
    const currentlevel = current.academicinformation?.currentlevel ?? "";
    const goals = current.examinationgoals;

    const isjunior = ["jss_1", "jss_2", "jss_3"].includes(currentlevel);

    let allowedsubjects: string[] = [];
    if (isjunior || goals?.bece) {
      allowedsubjects = juniorsubjects;
    } else if (goals?.waec || goals?.neco) {
      allowedsubjects = seniorsubjects;
    } else if (goals?.jamb) {
      allowedsubjects = jambsubjects;
    } else {
      allowedsubjects = seniorsubjects;
    }

    setavailablesubjects(allowedsubjects);

    const savedsubjects = current.subjects?.selectedsubjects ?? [];
    setselectedsubjects(
      savedsubjects.filter((subject: string) =>
        allowedsubjects.includes(subject)
      )
    );
    sethydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const current = getonboardingdata();
    saveonboardingdata({
      ...current,
      subjects: {
        selectedsubjects,
      },
    });
  }, [selectedsubjects, hydrated]);

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          subjects
        </h1>

        {error && (
          <p className="text-center text-sm text-rose-500 -mt-8 pb-6">
            {error}
          </p>
        )}

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={async (e) => {
            e.preventDefault();
            seterror("");

            if (selectedsubjects.length === 0) {
              seterror("please select at least one subject.");
              return;
            }

            const current = getonboardingdata();
            const personal = current.personalinformation;
            const academic = current.academicinformation;
            const goals = current.examinationgoals;

            if (!personal?.fullname?.trim() || !personal?.preferedname?.trim()) {
              seterror("please complete your personal information first.");
              return;
            }

            if (!academic?.currentlevel) {
              seterror("please complete your academic information first.");
              return;
            }

            const isjunior = ["jss_1", "jss_2", "jss_3"].includes(
              academic.currentlevel
            );
            const exams: string[] = [];
            if (isjunior) {
              if (goals?.bece) exams.push("bece");
            } else {
              if (goals?.waec) exams.push("waec");
              if (goals?.jamb) exams.push("jamb");
              if (goals?.neco) exams.push("neco");
            }

            if (
              exams.length === 0 ||
              !goals?.targetyear ||
              !goals?.targetscore?.trim()
            ) {
              seterror("please complete your examination goals first.");
              return;
            }

            saveonboardingdata({
              ...current,
              subjects: {
                selectedsubjects,
              },
            });

            setsubmitting(true);

            try {
              const res = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/onboarding`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  credentials: "include",
                  body: JSON.stringify({
                    fullname: personal.fullname,
                    preferedname: personal.preferedname,
                    profilepicurl: personal.profilepicurl,
                    currentlevel: academic.currentlevel,
                    schoolname: academic.schoolname,
                    schoollocation: academic.schoollocation,
                    intendedmajor: goals.intendedmajor,
                    intendedinstitution: goals.intendedinstitution,
                    targetscore: goals.targetscore,
                    targetyear: goals.targetyear,
                    exams,
                    subjects: selectedsubjects,
                  }),
                }
              );

              if (!res.ok) {
                const data = (await res.json().catch(() => null)) as {
                  message?: string;
                } | null;
                seterror(
                  data?.message ?? "failed to save onboarding information."
                );
                return;
              }

              clearonboardingdata();
              loader.start();
              router.push("/home");
            } catch {
              seterror("network error while saving your profile. please try again.");
            } finally {
              setsubmitting(false);
            }
          }}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              className="h-14 px-6 rounded-full border bg-border dark:bg-neutral-900 font-medium text-neutral-700 dark:text-neutral-400"
            >
              select subjects
            </button>

            {(availablesubjects ?? []).map((subject) => {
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
                    if (error) seterror("");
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
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full disabled:opacity-60`}
            type="submit"
            disabled={availablesubjects === null || submitting}
          >
            <p className="">{submitting ? "saving..." : "next"}</p>
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => {
              loader.start();
              router.push("/examination-goals");
            }}
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full border border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 transition-all text-neutral-400 hover:text-black dark:hover:text-white w-full`}
            type="button"
            disabled={submitting}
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
