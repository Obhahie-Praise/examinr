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
import { getonboardingdata, saveonboardingdata } from "@/lib/onboarding";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState, useEffect } from "react";

const ExaminationGoals = () => {
  const [intendedmajor, setintendedmajor] = useState("");
  const [intendedinstitution, setintendedinstitution] = useState("");
  const [targetscore, settargetscore] = useState("");
  const [targetyear, settargetyear] = useState("");

  const [waec, setwaec] = useState(false);
  const [neco, setneco] = useState(false);
  const [bece, setbece] = useState(false);
  const [jamb, setjamb] = useState(false);

  const [isjunior, setisjunior] = useState(false);
  const [error, seterror] = useState("");
  const [hydrated, sethydrated] = useState(false);

  const loader = useTopLoader();
  const router = useRouter();

  const examyear = [
    { label: "2027", value: "2027" },
    { label: "2028", value: "2028" },
    { label: "2029", value: "2029" },
    { label: "2030", value: "2030" },
    { label: "2031", value: "2031" },
  ];

  useEffect(() => {
    const current = getonboardingdata();

    const currentlevel = current.academicinformation?.currentlevel ?? "";

    const junior = ["jss_1", "jss_2", "jss_3"].includes(currentlevel);

    setisjunior(junior);

    const saved = current.examinationgoals;

    if (saved) {
      setintendedmajor(saved.intendedmajor ?? "");
      setintendedinstitution(saved.intendedinstitution ?? "");
      settargetscore(saved.targetscore ?? "");
      settargetyear(saved.targetyear ?? "");

      setwaec(junior ? false : (saved.waec ?? true));
      setjamb(junior ? false : (saved.jamb ?? true));
      setneco(junior ? false : (saved.neco ?? true));
      setbece(junior ? true : (saved.bece ?? false));
    } else {
      setwaec(!junior);
      setjamb(!junior);
      setneco(!junior);
      setbece(junior);
    }

    sethydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const current = getonboardingdata();
    saveonboardingdata({
      ...current,
      examinationgoals: {
        intendedmajor,
        intendedinstitution,
        targetscore,
        targetyear,
        waec,
        jamb,
        neco,
        bece,
      },
    });
  }, [
    intendedmajor,
    intendedinstitution,
    targetscore,
    targetyear,
    waec,
    jamb,
    neco,
    bece,
    hydrated,
  ]);

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          examination goals
        </h1>

        {error && (
          <p className="text-center text-sm text-rose-500 -mt-8 pb-6">
            {error}
          </p>
        )}

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => {
            e.preventDefault();
            seterror("");

            const hasExam = isjunior ? bece : waec || jamb || neco;
            if (!hasExam) {
              seterror("please select at least one target exam.");
              return;
            }

            if (!targetyear) {
              seterror("please select your target exam year.");
              return;
            }

            const trimmedScore = targetscore.trim();
            if (!trimmedScore || !/^\d+$/.test(trimmedScore) || Number(trimmedScore) <= 0) {
              seterror("please enter a valid numeric target exam score.");
              return;
            }

            const current = getonboardingdata();

            saveonboardingdata({
              ...current,
              examinationgoals: {
                intendedmajor: intendedmajor.trim(),
                intendedinstitution: intendedinstitution.trim(),
                targetscore: trimmedScore,
                targetyear,
                waec,
                jamb,
                neco,
                bece,
              },
            });

            loader.start();
            router.push("/subjects");
          }}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              className="h-14 px-6 rounded-full border bg-border dark:bg-neutral-900 font-medium text-neutral-700 dark:text-neutral-400"
            >
              target exam
            </button>

            {isjunior ? (
              <button
                type="button"
                className="h-14 px-6 rounded-full border font-medium bg-blue-500 text-white cursor-default"
              >
                bece
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${
                    waec
                      ? "bg-blue-500 text-white hover:bg-blue-400"
                      : "text-black hover:bg-border/40"
                  }`}
                  onClick={() => {
                    setwaec(!waec);
                    if (error) seterror("");
                  }}
                >
                  waec
                </button>

                <button
                  type="button"
                  className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${
                    jamb
                      ? "bg-blue-500 text-white hover:bg-blue-400"
                      : "text-black hover:bg-border/40"
                  }`}
                  onClick={() => {
                    setjamb(!jamb);
                    if (error) seterror("");
                  }}
                >
                  jamb/utme
                </button>

                <button
                  type="button"
                  className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${
                    neco
                      ? "bg-blue-500 text-white hover:bg-blue-400"
                      : "text-black hover:bg-border/40"
                  }`}
                  onClick={() => {
                    setneco(!neco);
                    if (error) seterror("");
                  }}
                >
                  neco
                </button>
              </>
            )}
          </div>

          <Select
            items={examyear}
            value={targetyear}
            onValueChange={(value) => {
              settargetyear(value ?? "");
              if (error) seterror("");
            }}
          >
            <SelectTrigger
              aria-label="target exam year"
              className={"min-w-full py-3"}
            >
              <SelectValue placeholder="target exam year" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {examyear.map((year) => {
                  return (
                    <SelectItem key={year.value} value={year.value}>
                      {year.label}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>

          <FloatingLabelInput
            label="target exam score/grade"
            defaultValue=""
            type="text"
            value={targetscore}
            onChange={(e) => {
              settargetscore(e);
              if (error) seterror("");
            }}
            clearable={false}
            className=""
            helperText=""
          />

          <FloatingLabelInput
            label="intended course"
            defaultValue=""
            type="text"
            value={intendedmajor}
            onChange={(e) => {
              setintendedmajor(e);
            }}
            clearable={false}
            className=""
            helperText=""
          />

          <FloatingLabelInput
            label="intended institution"
            defaultValue=""
            type="text"
            value={intendedinstitution}
            onChange={(e) => {
              setintendedinstitution(e);
            }}
            clearable={false}
            className=""
            helperText=""
          />

          <button
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} />
          </button>

          <button
            onClick={() => {
              loader.start();
              router.push("/academic-information");
            }}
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

export default ExaminationGoals;
