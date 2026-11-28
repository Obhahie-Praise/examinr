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
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState } from "react";

const AcademicInformation = () => {
  const [schoollocation, setschoollocation] = useState("");
  const [schoolname, setschoolname] = useState("");
  const router = useRouter();
  const loader = useTopLoader()

  const levels = [
    { label: "select your current level", value: null },
    { label: "jss 1", value: "jss_1" },
    { label: "jss 2", value: "jss_2" },
    { label: "jss 3", value: "jss_3" },
    { label: "ss 1", value: "ss_1" },
    { label: "ss 3", value: "ss_2" },
    { label: "ss 3", value: "ss_3" },
    { label: "not in school", value: "not_in_school" },
  ];

  return (
    <div className="flex items-center justify-center min-h-full pt-20 pb-10">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          academic information
        </h1>

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <Select items={levels}>
            <SelectTrigger
              aria-label="current class Level"
              className={"min-w-full py-3"}
            >
              <SelectValue />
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

          <button
            onClick={() => {loader.start(); router.push("/examination-goals")}}
            className={`cursor-pointer  flex items-center justify-center gap-3  text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => {loader.start(); router.push("/personal-information")}}
            className={`cursor-pointer flex items-center justify-center gap-3  text-lg font-medium py-3 rounded-full border border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 transition-all text-neutral-400 hover:text-black dark:hover:text-white w-full`}
            type="submit"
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
