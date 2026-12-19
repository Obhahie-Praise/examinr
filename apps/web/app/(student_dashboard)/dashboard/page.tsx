import ExamReadinessGuage from "@/components/student_dashboard/examreadinessguage";
import PickOffSection from "@/components/student_dashboard/pickoff";
import StudentDashboardMetrics from "@/components/student_dashboard/studentdashboardmetrics";
import ThemeImage from "@/components/ui/theme-img";
import { BookOpen, BookOpenCheck, Gamepad, Gamepad2, Swords } from "lucide-react";
import Link from "next/link";
import React from "react";

const StudentDashboardPage = () => {
  const userstate = "";
  const startoptions = [
    {
      label: "study",
      icon: BookOpen,
      subtext: "learn subjects and topics",
      href: "/study",
    },
    {
      label: "practice",
      icon: BookOpenCheck,
      subtext: "answer past questions",
      href: "/practice",
    },
    {
      label: "games",
      icon: Gamepad2,
      subtext: "play educational games",
      href: "/games",
    },
    {
      label: "challenge",
      icon: Swords,
      subtext: "try a quick challenge",
      href: "/challenge",
    },
  ];

  return (
    <div className="">
      {userstate == "new" ? (
        <div className="pt-10">
          <div className="">
            <div className="text-4xl tracking-tight font-semibold flex items-center gap-3 mx-auto w-fit">
              welcome to{" "}
              <ThemeImage
                lightsrc={"/examinr-lightmode.svg"}
                darksrc={"/examinr-logo.svg"}
                alt="examinr ai logo"
                height={0}
                width={180}
                loading="eager"
              />
            </div>
            <p className="text-2xl font-medium text-center text-neutral-400 py-6">
              where would you like to start?
            </p>
          </div>
          <div className="">
            <div className="grid grid-cols-2 max-w-4xl mx-auto gap-3">
              {startoptions.map((option) => {
                return (
                  <Link href={option.href} className="bg-neutral-200/40 hover:bg-neutral-100 transition-all rounded-4xl px-20 py-5" key={option.label}>
                    <div className="py-2">
                      <option.icon size={40} strokeWidth={1.5} className="mx-auto" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-2xl font-semibold">{option.label}</h3>
                      <p className="text-lg font-medium text-neutral-500">{option.subtext}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="pb-6">
            <p className="font-medium text-3xl">welcome, praise!</p>
          </div>
          <div className="grid grid-cols-12 w-full">
            <div className="col-span-8">
              <StudentDashboardMetrics />
            </div>
            <div className="col-span-4 w-full ">
              <ExamReadinessGuage />
            </div>
            <div className="col-span-8">
              <PickOffSection />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StudentDashboardPage;
