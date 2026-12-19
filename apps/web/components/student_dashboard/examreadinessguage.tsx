"use client";
import React from "react";
import { Gauge } from "../ui/charts";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

const ExamReadinessGuage = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="">
        <Gauge
          defaultLabel="exam readiness"
          ariaLabel="exam readiness"
          centerValue={100}
          suffix="%"
          value={80}
          inactiveFillOpacity={0.4}
          activeFill="oklch(62.3% 0.214 259.815)"
          width={300}
          height={300}
        />
      </div>
      {/* <div className="flex items-center gap-3 text-sm">
        <Link href={"/practice"} className="flex w-fit items-center gap-3 px-6 py-3 rounded-full bg-neutral-200 font-medium ">
          see details{" "}
          <Info size={16} strokeWidth={2.0} />
        </Link>
        <Link href={"/practice"} className="flex flex-1 items-center gap-3 px-6 py-3 rounded-full bg-blue-500 text-white font-medium ">
          answer past questions to boost!{" "}
          <ArrowRight size={16} strokeWidth={2.0} />
        </Link>
      </div> */}
    </div>
  );
};

export default ExamReadinessGuage;
