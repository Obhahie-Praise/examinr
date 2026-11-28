"use client";
import { FileDropZone } from "@/components/ui/file-drop-zone";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState } from "react";

const PersonalInformation = () => {
  const [fullname, setfullname] = useState("");
  const [preferedname, setpreferedname] = useState("");
  const router = useRouter();
  const loader = useTopLoader();

  return (
    <div className="flex items-center justify-center min-h-full pt-20">
      <div className="">
        <h1 className="text-center font-semibold text-3xl pb-12">
          personal information
        </h1>

        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <FloatingLabelInput
            label="your fullname"
            defaultValue=""
            type="text"
            value={fullname}
            onChange={(e) => {
              setfullname(e);
            }}
            clearable={false}
            className=""
            helperText=""
          />
          <FloatingLabelInput
            label="prefered name"
            defaultValue=""
            type="text"
            value={preferedname}
            onChange={(e) => {
              setpreferedname(e);
            }}
            clearable={false}
            className=""
            helperText=""
          />
          <FileDropZone
            multiple={false}
            showSamples={false}
            className="min-w-full"
            purpose="profile pic"
          />

          <button
            onClick={() => {
              loader.start();
              router.push("/academic-information");
            }}
            className={`cursor-pointer flex items-center justify-center gap-3 text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">next</p>
            <ArrowRight size={20} strokeWidth={2.3} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default PersonalInformation;
