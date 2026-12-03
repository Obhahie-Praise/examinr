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

const AcademicInformation = () => {
  const [currentlevel, setcurrentlevel] = useState("");
  const [schoollocation, setschoollocation] = useState("");
  const [schoolname, setschoolname] = useState("");
  const [error, seterror] = useState("");
  const [hydrated, sethydrated] = useState(false);

  const router = useRouter();
  const loader = useTopLoader();

  const levels = [
    { label: "jss 1", value: "jss_1" },
    { label: "jss 2", value: "jss_2" },
    { label: "jss 3", value: "jss_3" },
    { label: "ss 1", value: "ss_1" },
    { label: "ss 2", value: "ss_2" },
    { label: "ss 3", value: "ss_3" },
    { label: "not in school", value: "not_in_school" },
  ];

  const isnotinschool = currentlevel === "not_in_school";

  useEffect(() => {
    const current = getonboardingdata();

    setcurrentlevel(current.academicinformation?.currentlevel ?? "");
    setschoolname(current.academicinformation?.schoolname ?? "");
    setschoollocation(current.academicinformation?.schoollocation ?? "");
    sethydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const current = getonboardingdata();
    saveonboardingdata({
      ...current,
      academicinformation: {
        currentlevel,
        schoolname: isnotinschool ? "" : schoolname,
        schoollocation: isnotinschool ? "" : schoollocation,
      },
    });
  }, [currentlevel, schoolname, schoollocation, isnotinschool, hydrated]);

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          academic information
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

            if (!currentlevel) {
              seterror("please select your current level.");
              return;
            }

            const current = getonboardingdata();

            saveonboardingdata({
              ...current,
              academicinformation: {
                currentlevel,
                schoolname: isnotinschool ? "" : schoolname.trim(),
                schoollocation: isnotinschool ? "" : schoollocation.trim(),
              },
            });

            loader.start();
            router.push("/examination-goals");
          }}
        >
          <Select
            items={levels}
            value={currentlevel}
            onValueChange={(value) => {
              setcurrentlevel(value ?? "");
              if (error) seterror("");
            }}
          >
            <SelectTrigger
              aria-label="current class level"
              className={"min-w-full py-3"}
            >
              <SelectValue placeholder="select your current level" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {levels.map((level) => {
                  return (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  );
                })}
              </SelectGroup>
            </SelectContent>
          </Select>

          {!isnotinschool && (
            <>
              <FloatingLabelInput
                label="school name"
                defaultValue=""
                type="text"
                value={schoolname}
                onChange={(e) => {
                  setschoolname(e);
                }}
                clearable={false}
                className=""
                helperText=""
              />

              <FloatingLabelInput
                label="school location"
                defaultValue=""
                type="text"
                value={schoollocation}
                onChange={(e) => {
                  setschoollocation(e);
                }}
                clearable={false}
                className=""
                helperText=""
              />
            </>
          )}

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
              router.push("/personal-information");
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

export default AcademicInformation;
