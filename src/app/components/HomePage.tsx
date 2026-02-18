import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { Bell, TrendingUp, AlertTriangle, BookOpen, ArrowRight } from "lucide-react";

import logoImg from "../../assets/logo.jpeg";
const avatarUrl = logoImg;

export default function HomePage() {
  const { subjects, settings, schedule } = useApp();
  const navigate = useNavigate();

  const goal = settings.semesterTarget;

  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const totalClasses = subjects.reduce((sum, s) => sum + s.totalClasses, 0);
  const overallPercentage = totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;

  const atRiskSubjects = subjects.filter((s) => {
    const pct = s.totalClasses > 0 ? (s.attended / s.totalClasses) * 100 : 100;
    return pct < goal;
  });

  const now = new Date();
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dayName = days[now.getDay()].toUpperCase();
  const monthName = months[now.getMonth()].toUpperCase();
  const todayDayName = days[now.getDay()];

  const isDark = settings.darkMode;

  // Count today's classes from schedule
  const todayClassCount = schedule.filter((s) => s.day === todayDayName).length;

  // Calculate how many total classes can be skipped across all subjects
  const totalSkippable = subjects.reduce((sum, s) => {
    if (goal <= 0 || s.totalClasses === 0) return sum;
    const canSkip = Math.floor((s.attended * 100) / goal - s.totalClasses);
    return sum + Math.max(0, canSkip);
  }, 0);

  // Calculate how many classes can be skipped for a subject while staying at/above goal
  const getSkippableClasses = (attended: number, total: number) => {
    if (goal <= 0 || total === 0) return 0;
    const canSkip = Math.floor((attended * 100) / goal - total);
    return Math.max(0, canSkip);
  };

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#fafafa] dark:bg-[#0a0a0a] pb-[100px] pt-8">
      {/* Header */}
      <div className="w-full px-6 pt-10 pb-6">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] tracking-[0.65px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
              {dayName}, {monthName} {now.getDate()}
            </span>
            <h1 className="text-[24px] tracking-[-0.6px] text-[#0f172a] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "32px" }}>
              Good morning, Mayank
            </h1>
          </div>
          <div className="flex gap-3 items-center">
            <div className="bg-white dark:bg-[#1a1a1a] rounded-full size-[44px] flex items-center justify-center border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none">
              <Bell size={18} color="#64748B" />
            </div>
            <div className="rounded-full size-[44px] overflow-hidden shadow-[0px_0px_0px_2px_white,0px_4px_6px_-1px_rgba(0,0,0,0.1)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.1)]">
              <img src={avatarUrl} alt="Avatar" className="size-full object-cover object-top" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-6 flex flex-col gap-4">
        {/* Attendance Card */}
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[36px] p-6 border border-[#f1f5f9] dark:border-transparent shadow-sm dark:shadow-none">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] tracking-[1.1px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 700 }}>
                Attendance
              </span>
              <span className="text-[48px] tracking-[-1.2px] text-[#0f172a] dark:text-white" style={{ fontWeight: 700, lineHeight: "48px" }}>
                {overallPercentage}%
              </span>
            </div>
            <div className="bg-[#eff6ff] dark:bg-[rgba(59,130,246,0.1)] rounded-[28px] size-[48px] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="M4 14H6V9H4V14M12 14H14V4H12V14M8 14H10V11H8V14M8 9H10V7H8V9M2 18C1.45 18 0.979 17.804 0.588 17.413C0.196 17.021 0 16.55 0 16V2C0 1.45 0.196 0.979 0.588 0.588C0.979 0.196 1.45 0 2 0H16C16.55 0 17.021 0.196 17.413 0.588C17.804 0.979 18 1.45 18 2V16C18 16.55 17.804 17.021 17.413 17.413C17.021 17.804 16.55 18 16 18H2Z"
                  fill="#3B82F6"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] rounded-full px-3 py-1 inline-flex items-center gap-[6px]">
              <TrendingUp size={12} color={isDark ? "#34d399" : "#059669"} strokeWidth={3} />
              <span className="text-[12px] tracking-[0.3px] text-[#059669] dark:text-[#34d399]" style={{ fontWeight: 700 }}>
                Target: {goal}%
              </span>
            </div>
            <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
              {totalAttended}/{totalClasses} classes
            </span>
          </div>
        </div>

        {/* Two Cards Row */}
        <div className="flex gap-4">
          {/* At Risk Card */}
          <div className="flex-1 bg-white dark:bg-[#1a1a1a] rounded-[36px] p-5 border border-[#f1f5f9] dark:border-transparent shadow-sm dark:shadow-none flex flex-col justify-between aspect-square">
            <div className="flex flex-col gap-4">
              <div className="bg-[#fff7ed] dark:bg-[rgba(249,115,22,0.1)] rounded-[20px] size-[40px] flex items-center justify-center">
                <AlertTriangle size={18} color="#F97316" />
              </div>
              <span className="text-[11px] tracking-[1.1px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 700 }}>
                At Risk
              </span>
            </div>
            <div className="flex flex-col gap-[10px]">
              {atRiskSubjects.slice(0, 2).map((s) => (
                <div key={s.id} className="flex items-center gap-2">
                  <div className="bg-[#f97316] rounded-full size-[6px] shadow-[0px_0px_8px_0px_rgba(249,115,22,0.4)]" />
                  <span className="text-[14px] text-[#334155] dark:text-[#e2e8f0]" style={{ fontWeight: 600 }}>{s.name}</span>
                </div>
              ))}
              {atRiskSubjects.length === 0 && (
                <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]">All good!</span>
              )}
            </div>
          </div>

          {/* Today's Classes Card (replaces Goal card) */}
          <div className="flex-1 bg-white dark:bg-[#1a1a1a] rounded-[36px] p-5 border border-[#f1f5f9] dark:border-transparent shadow-sm dark:shadow-none flex flex-col justify-between aspect-square">
            <div className="flex flex-col gap-4">
              <div className="bg-[#eff6ff] dark:bg-[rgba(59,130,246,0.1)] rounded-[20px] size-[40px] flex items-center justify-center">
                <BookOpen size={17} color="#60A5FA" />
              </div>
              <span className="text-[11px] tracking-[1.1px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 700 }}>
                Today
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-[24px] tracking-[-0.6px] text-[#0f172a] dark:text-white" style={{ fontWeight: 700, lineHeight: "32px" }}>
                  {todayClassCount}
                </span>
                <span className="text-[10px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                  class{todayClassCount !== 1 ? "es" : ""}
                </span>
              </div>
              <div className="bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] rounded-full px-2 py-[3px] inline-flex items-center gap-1 w-fit">
                <span className="text-[11px] text-[#059669] dark:text-[#34d399]" style={{ fontWeight: 600 }}>
                  {totalSkippable} skip{totalSkippable !== 1 ? "s" : ""} left
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Your Subjects — shows skippable classes */}
        <div className="flex flex-col gap-3 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[18px] text-[#0f172a] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "28px" }}>
              Your Subjects
            </h3>
          </div>

          {subjects.map((subject) => {
            const pct = subject.totalClasses > 0 ? Math.round((subject.attended / subject.totalClasses) * 100) : 0;
            const canSkip = getSkippableClasses(subject.attended, subject.totalClasses);
            const isAtRisk = pct < goal;

            return (
              <div
                key={subject.id}
                onClick={() => navigate(`/subjects/${subject.id}`)}
                className="bg-white dark:bg-[#1a1a1a] rounded-[20px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none p-4 flex flex-col gap-3 cursor-pointer active:scale-[0.98] transition-transform"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="rounded-[12px] size-[36px] flex items-center justify-center"
                      style={{ backgroundColor: isDark ? `${subject.iconBg}22` : subject.iconBg }}
                    >
                      <div className="rounded-full size-[8px]" style={{ backgroundColor: subject.iconColor }} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[15px] text-[#0f172a] dark:text-white" style={{ fontWeight: 600 }}>
                        {subject.name}
                      </span>
                      <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                        {subject.attended}/{subject.totalClasses} classes
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[18px] tracking-[-0.45px] ${isAtRisk ? "text-[#f97316]" : "text-[#0f172a] dark:text-white"}`} style={{ fontWeight: 700 }}>
                      {pct}%
                    </span>
                    <ArrowRight size={14} color={isDark ? "#475569" : "#cbd5e1"} />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="bg-[#f1f5f9] dark:bg-[rgba(255,255,255,0.05)] h-[6px] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, pct)}%`,
                      backgroundColor: isAtRisk ? "#f97316" : (isDark ? "#3b82f6" : "#60a5fa"),
                    }}
                  />
                </div>

                {/* Skip badge */}
                <div className="flex items-center justify-between">
                  {canSkip > 0 ? (
                    <div className="bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] rounded-full px-3 py-[5px] inline-flex items-center gap-[5px]">
                      <span className="text-[12px] text-[#059669] dark:text-[#34d399]" style={{ fontWeight: 600 }}>
                        Can skip {canSkip} class{canSkip !== 1 ? "es" : ""}
                      </span>
                    </div>
                  ) : (
                    <div className="bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.1)] rounded-full px-3 py-[5px] inline-flex items-center gap-[5px]">
                      <span className="text-[12px] text-[#ef4444] dark:text-[#f87171]" style={{ fontWeight: 600 }}>
                        Can't skip any
                      </span>
                    </div>
                  )}
                  <span className="text-[11px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                    Target: {goal}%
                  </span>
                </div>
              </div>
            );
          })}

          {subjects.length === 0 && (
            <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] p-6 text-center">
              <span className="text-[14px] text-[#94a3b8] dark:text-[#64748b]">No subjects added yet</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}