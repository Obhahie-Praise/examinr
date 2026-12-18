import ExamReadinessGuage from "@/components/student_dashboard/examreadinessguage";
import StudentDashboardMetrics from "@/components/student_dashboard/studentdashboardmetrics";
import React from "react";

const StudentDashboardPage = () => {
  return (
    <div className="">
      <div className="pb-6">
        <p className="font-medium text-3xl">welcome, praise!</p>
      </div>
      <div className="grid grid-cols-12 w-full">
        <div className="col-span-7">
          <StudentDashboardMetrics />
        </div>
        <div className="col-span-5 w-full ">
<ExamReadinessGuage />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;
