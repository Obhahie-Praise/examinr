import { BookOpenCheck, Clock, Flame, Target } from "lucide-react";
import React from "react";

const StudentDashboardMetrics = () => {
  return (
    <div className="grid grid-cols-2 w-full gap-6">
      <div className="group transition-all p-6 bg-neutral-100 rounded-3xl hover:bg-neutral-200/50">
        <div className="flex items-center transition-all group-hover:text-black text-neutral-500 justify-between pb-6">
          <p className="font-medium text-sm">questions attempted</p>
          <BookOpenCheck strokeWidth={1.7} size={16} />
        </div>
        <p className="font-semibold text-4xl tracking-tight">248</p>
      </div>
      <div className="group transition-all p-6 bg-neutral-100 rounded-3xl hover:bg-neutral-200/50">
        <div className="flex items-center transition-all group-hover:text-black text-neutral-500 justify-between pb-6">
          <p className="font-medium text-sm">aggregate score</p>
          <Target strokeWidth={1.7} size={16} />
        </div>
        <p className="font-semibold text-4xl tracking-tight">76%</p>
      </div>
      <div className="group transition-all p-6 bg-neutral-100 rounded-3xl hover:bg-neutral-200/50">
        <div className="flex items-center transition-all group-hover:text-black text-neutral-500 justify-between pb-6">
          <p className="font-medium text-sm">current streak</p>
          <Flame strokeWidth={1.7} size={16} />
        </div>
        <p className="font-semibold text-4xl tracking-tight">5 days</p>
      </div>
      <div className="group transition-all p-6 bg-neutral-100 rounded-3xl hover:bg-neutral-200/50">
        <div className="flex items-center transition-all group-hover:text-black text-neutral-500 justify-between pb-6">
          <p className="font-medium text-sm">study time</p>
          <Clock strokeWidth={1.7} size={16} />
        </div>
        <p className="font-semibold text-4xl tracking-tight">12.5h</p>
      </div>
    </div>
  );
};

export default StudentDashboardMetrics;
