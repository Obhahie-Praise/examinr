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

const ExaminationGoals = () => {
  const [intendedmajor, setintendedmajor] = useState("");
  const [intendedinstitution, setintendedinstitution] = useState("");
  const [targetscore, settargetscore] = useState("");
  const [waec, setwaec] = useState(false);
  const [neco, setneco] = useState(false);
  const [bece, setbece] = useState(false);
  const [jamb, setjamb] = useState(false);
  const loader = useTopLoader()
  const router = useRouter();

  const examyear = [
    { label: "target exam year", value: null },
    { label: "2027", value: "2027" },
    { label: "2028", value: "2028e" },
    { label: "2029", value: "2029" },
    { label: "2030", value: "2030" },
    { label: "2031", value: "2031" },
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
                <button className="h-14 px-6 rounded-full border bg-border dark:bg-neutral-900 font-medium text-neutral-700 dark:text-neutral-400">target exam</button>
                <button onClick={() => setwaec(!waec)} className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${waec ? 'bg-blue-500 text-white hover:bg-blue-400' : 'text-black  hover:bg-border/40'}`} >waec</button>
                <button onClick={() => setjamb(!jamb)} className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${jamb ? 'bg-blue-500 text-white hover:bg-blue-400' : 'text-black  hover:bg-border/40'}`} >jamb/utme</button>
                <button onClick={() => setneco(!neco)} className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${neco ? 'bg-blue-500 text-white hover:bg-blue-400' : 'text-black  hover:bg-border/40'}`} >neco</button>
                <button onClick={() => setbece(!bece)} className={`h-14 px-6 rounded-full border font-medium text-neutral-500 cursor-pointer transition-all ${bece ? 'bg-blue-500 text-white hover:bg-blue-400' : 'text-black  hover:bg-border/40'}`} >bece</button>
            </div>

          <Select items={examyear}>
            <SelectTrigger
              aria-label="target exam year"
              className={"min-w-full py-3"}
            >
              <SelectValue />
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
            label="target exam score"
            defaultValue=""
            type="text"
            value={targetscore}
            onChange={(e) => {
              settargetscore(e);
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
            onClick={() => {loader.start(); router.push("/subjects")}}
            className={`cursor-pointer  flex items-center justify-center gap-3  text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} />
          </button>
          <button
            onClick={() => router.push("/academic-information")}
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

export default ExaminationGoals;
