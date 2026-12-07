import React from "react";

const StudentDashboardLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <div className="min-h-screen">
      <aside className="">

      </aside>
      <main className="">
        {children}
      </main>
    </div>
  );
};

export default StudentDashboardLayout;
