import { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  Sigma,
  ScrollText,
  Monitor,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const avatarUrl = "https://images.unsplash.com/photo-1758521540968-3af0cc2074a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHN0dWRlbnQlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGVhZHNob3R8ZW58MXx8fHwxNzcxNDI2OTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const iconMap: Record<string, React.ElementType> = {
  sigma: Sigma,
  scroll: ScrollText,
  monitor: Monitor,
};

const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function TodayPage() {
  const { todayClasses, markAttendance, settings } = useApp();

  const now = new Date();
  const [weekOffset, setWeekOffset] = useState(0);

  // Calculate the Monday of the offset week
  const currentDay = now.getDay(); // 0=Sun, 1=Mon
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
  const baseMonday = new Date(now);
  baseMonday.setDate(now.getDate() + mondayOffset + weekOffset * 7);

  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(baseMonday);
    date.setDate(baseMonday.getDate() + i);
    return date;
  });

  // Determine which day is selected (today if viewing current week, otherwise Monday)
  const todayIndex = weekOffset === 0 ? (now.getDay() === 0 ? 6 : now.getDay() - 1) : -1;
  const [selectedIdx, setSelectedIdx] = useState(todayIndex >= 0 ? todayIndex : 0);

  const selectedDate = weekDates[selectedIdx] || weekDates[0];
  const displayMonth = monthNames[selectedDate.getMonth()];
  const displayYear = selectedDate.getFullYear();

  const isDark = settings.darkMode;

  const isToday = (date: Date) => {
    return date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  };

  return (
    <div className="flex flex-col items-start w-full">
      {/* Header Section */}
      <div className="bg-white dark:bg-[#0a0a0a] w-full z-10">
        <div className="flex flex-col gap-4 px-6 pt-12 pb-4">
          {/* Title Row */}
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-1">
              <h1 className="text-[30px] tracking-[-0.75px] text-[#111827] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "36px" }}>
                Today
              </h1>
            </div>
            <div className="rounded-full size-[44px] overflow-hidden shadow-[0px_0px_0px_2px_white,0px_4px_6px_-1px_rgba(0,0,0,0.1)] dark:shadow-[0px_0px_0px_1px_rgba(255,255,255,0.1)]">
              <img src={avatarUrl} alt="Avatar" className="size-full object-cover" />
            </div>
          </div>

          {/* Month nav */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => { setWeekOffset(w => w - 1); setSelectedIdx(0); }}
              className="bg-transparent border-none cursor-pointer p-1 flex items-center justify-center"
            >
              <ChevronLeft size={18} color={isDark ? "#64748b" : "#94a3b8"} />
            </button>
            <span className="text-[15px] text-[#0f172a] dark:text-white" style={{ fontWeight: 600 }}>
              {displayMonth} {displayYear}
            </span>
            <button
              onClick={() => { setWeekOffset(w => w + 1); setSelectedIdx(0); }}
              className="bg-transparent border-none cursor-pointer p-1 flex items-center justify-center"
            >
              <ChevronRight size={18} color={isDark ? "#64748b" : "#94a3b8"} />
            </button>
          </div>

          {/* Week Day Picker */}
          <div className="flex items-center justify-between w-full">
            {weekDates.map((date, idx) => {
              const isSelected = idx === selectedIdx;
              const isTodayDate = isToday(date);
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedIdx(idx)}
                  className="flex flex-col gap-2 items-center bg-transparent border-none cursor-pointer p-0"
                >
                  <span
                    className="text-[12px]"
                    style={{
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? "#308ce8" : (isDark ? "#64748b" : "#9ca3af"),
                    }}
                  >
                    {daysOfWeek[idx]}
                  </span>
                  <div
                    className={`rounded-full size-[40px] flex items-center justify-center transition-colors ${isSelected ? "bg-[#308ce8]" : isTodayDate ? (isDark ? "bg-[rgba(255,255,255,0.06)]" : "bg-[#f1f5f9]") : ""}`}
                    style={
                      isSelected
                        ? { boxShadow: "0px 4px 6px -1px rgba(48,140,232,0.3)" }
                        : {}
                    }
                  >
                    <span
                      className="text-[14px] text-center"
                      style={{
                        fontWeight: isSelected || isTodayDate ? 700 : 600,
                        color: isSelected ? "white" : (isDark ? "#e2e8f0" : "#4b5563"),
                      }}
                    >
                      {date.getDate()}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="w-full px-6 pt-6 flex flex-col">
        {todayClasses.map((cls, idx) => {
          const Icon = iconMap[cls.iconPath] || Sigma;
          const isLast = idx === todayClasses.length - 1;
          const isPending = cls.status === "pending";
          const isMarked = cls.status === "marked";
          const isAbsent = cls.status === "absent";

          const hour = parseInt(cls.startTime.split(":")[0]);
          const period = hour >= 12 ? "PM" : "AM";
          const displayHour = hour > 12 ? hour - 12 : hour;
          const displayTime = `${displayHour.toString().padStart(2, "0")}:${cls.startTime.split(":")[1]}`;

          return (
            <div key={cls.id} className="flex gap-4 items-stretch w-full">
              {/* Time Column */}
              <div className="flex flex-col items-center min-w-[60px] pt-2 shrink-0">
                <span className="text-[14px] text-[#111827] dark:text-white" style={{ fontWeight: 600 }}>
                  {displayTime}
                </span>
                <span className="text-[12px] text-[#9ca3af] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                  {period}
                </span>
                {!isLast && (
                  <div className="flex-1 flex justify-center pt-2">
                    <div className="w-[2px] bg-[#e5e7eb] dark:bg-[rgba(255,255,255,0.08)] rounded-full h-full min-h-[40px]" />
                  </div>
                )}
              </div>

              {/* Card */}
              <div className="flex-1 bg-white dark:bg-[#1a1a1a] rounded-[16px] border border-[#f3f4f6] dark:border-[rgba(255,255,255,0.06)] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.03)] dark:shadow-none p-5 mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[18px] text-[#111827] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "22.5px" }}>
                      {cls.name}
                    </h3>
                    <div className="flex items-center gap-[6px]">
                      <MapPin size={13} color={isDark ? "#64748b" : "#6B7280"} />
                      <span className="text-[14px] text-[#6b7280] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                        {cls.room}
                      </span>
                    </div>
                  </div>
                  <div
                    className="rounded-full size-[40px] flex items-center justify-center"
                    style={{ backgroundColor: isDark ? `${cls.iconBg}22` : cls.iconBg }}
                  >
                    <Icon size={16} color={cls.iconColor} />
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  <Clock size={13} color={isDark ? "#64748b" : "#9CA3AF"} />
                  <span className="text-[12px] text-[#9ca3af] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                    {cls.startTime} - {cls.endTime}
                  </span>
                </div>

                {/* Attendance Buttons */}
                {isPending && (
                  <div className="flex gap-3 pt-1">
                    <button
                      onClick={() => markAttendance(cls.id, "present")}
                      className="flex-1 bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] rounded-full h-[40px] flex items-center justify-center gap-2 border-none cursor-pointer"
                    >
                      <CheckCircle size={15} color={isDark ? "#34d399" : "#059669"} />
                      <span className="text-[14px] text-[#059669] dark:text-[#34d399]" style={{ fontWeight: 600 }}>
                        Present
                      </span>
                    </button>
                    <button
                      onClick={() => markAttendance(cls.id, "absent")}
                      className="flex-1 bg-[#f9fafb] dark:bg-[rgba(255,255,255,0.05)] rounded-full h-[40px] flex items-center justify-center gap-2 border-none cursor-pointer"
                    >
                      <XCircle size={15} color={isDark ? "#94a3b8" : "#6B7280"} />
                      <span className="text-[14px] text-[#6b7280] dark:text-[#94a3b8]" style={{ fontWeight: 600 }}>
                        Absent
                      </span>
                    </button>
                  </div>
                )}

                {isMarked && (
                  <div className="flex justify-center pt-1">
                    <div className="bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] rounded-full px-6 h-[40px] flex items-center justify-center gap-2 border border-[#d1fae5] dark:border-[rgba(16,185,129,0.2)]">
                      <CheckCircle size={15} color={isDark ? "#34d399" : "#059669"} fill={isDark ? "#34d399" : "#059669"} />
                      <span className="text-[14px] text-[#059669] dark:text-[#34d399]" style={{ fontWeight: 600 }}>
                        Marked Present
                      </span>
                    </div>
                  </div>
                )}

                {isAbsent && (
                  <div className="flex justify-center pt-1">
                    <div className="bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.1)] rounded-full px-6 h-[40px] flex items-center justify-center gap-2 border border-[#fecaca] dark:border-[rgba(239,68,68,0.2)]">
                      <XCircle size={15} color="#EF4444" fill="#EF4444" />
                      <span className="text-[14px] text-[#EF4444]" style={{ fontWeight: 600 }}>
                        Marked Absent
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
