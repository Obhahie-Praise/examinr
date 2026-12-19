import StudentSidebar from "@/components/student_dashboard/sidebar";
import React from "react";

const StudentDashboardLayout = ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="h-screen overflow-hidden flex bg-neutral-200/60 dark:bg-neutral-950 py-2.5 pr-2.5">
      <StudentSidebar />
      <main className="flex-1 h-full">
        <div className="bg-neutral-50 dark:bg-neutral-900/80 rounded-4xl h-full p-6 overflow-auto">{children}</div>
      </main>
    </div>
  );
};

export default StudentDashboardLayout;
