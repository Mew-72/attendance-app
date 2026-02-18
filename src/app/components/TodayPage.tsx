import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  CalendarOff,
} from "lucide-react";

const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];
const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatTime12(time24: string): string {
  const [h, m] = time24.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${hour12.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
}

function toDateStr(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function TodayPage() {
  const { schedule, subjects, attendanceRecords, todayClasses, markAttendance, settings } = useApp();

  const now = new Date();
  const [weekOffset, setWeekOffset] = useState(0);

  // Calculate the Monday of the offset week
  const currentDay = now.getDay();
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
  const baseMonday = new Date(now);
  baseMonday.setDate(now.getDate() + mondayOffset + weekOffset * 7);

  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(baseMonday);
    date.setDate(baseMonday.getDate() + i);
    return date;
  });

  const todayIndex = weekOffset === 0 ? (now.getDay() === 0 ? 6 : now.getDay() - 1) : -1;
  const [selectedIdx, setSelectedIdx] = useState(todayIndex >= 0 ? todayIndex : 0);

  const selectedDate = weekDates[selectedIdx] || weekDates[0];
  const displayMonth = monthNames[selectedDate.getMonth()];
  const displayYear = selectedDate.getFullYear();

  const isDark = settings.darkMode;

  const isToday = (date: Date) =>
    date.getDate() === now.getDate() && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();

  const isSelectedToday = isToday(selectedDate);
  const isSelectedPast = selectedDate < new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const selectedDayName = dayNames[selectedDate.getDay()];
  const selectedDateStr = toDateStr(selectedDate);

  // Build classes for the selected date from the schedule
  const selectedClasses = useMemo(() => {
    // For today, use the context todayClasses (which already have live statuses)
    if (isSelectedToday) {
      return todayClasses;
    }

    // For other dates, build from schedule
    const dayEntries = schedule
      .filter((s) => s.day === selectedDayName)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));

    return dayEntries
      .map((entry) => {
        const subject = subjects.find((s) => s.id === entry.subjectId);
        if (!subject) return null;

        // Look up attendance record for this subject on this date
        const record = attendanceRecords.find(
          (r) => r.subjectId === entry.subjectId && r.date === selectedDateStr
        );

        let status: "present" | "absent" | "pending" | "marked" = "pending";
        if (record) {
          status = record.status === "present" ? "marked" : "absent";
        } else if (isSelectedPast) {
          status = "pending"; // past but no record → show as unmarked
        }

        return {
          id: entry.id,
          subjectId: entry.subjectId,
          name: subject.name,
          room: entry.room,
          startTime: entry.startTime,
          endTime: formatTime12(entry.endTime),
          iconColor: subject.iconColor,
          iconBg: subject.iconBg,
          iconPath: subject.iconPath,
          status,
        };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);
  }, [isSelectedToday, todayClasses, schedule, subjects, attendanceRecords, selectedDayName, selectedDateStr, isSelectedPast]);

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#fafafa] dark:bg-[#0a0a0a] pb-[100px]">
      {/* Header Section */}
      <div className="bg-white dark:bg-[#0a0a0a] w-full z-10 sticky top-0">
        <div className="flex flex-col gap-4 px-6 pt-14 pb-4">
          {/* Title Row */}
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-1">
              <h1 className="text-[30px] tracking-[-0.75px] text-[#111827] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "36px" }}>
                {isSelectedToday ? "Today" : selectedDayName}
              </h1>
              {!isSelectedToday && (
                <span className="text-[13px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                  {displayMonth} {selectedDate.getDate()}, {displayYear}
                </span>
              )}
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
        {selectedClasses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-4">
            <CalendarOff size={48} color={isDark ? "#334155" : "#cbd5e1"} />
            <span className="text-[16px] text-[#94a3b8] dark:text-[#475569]" style={{ fontWeight: 500 }}>
              No classes on {selectedDayName}
            </span>
          </div>
        )}

        {selectedClasses.map((cls, idx) => {
          const isLast = idx === selectedClasses.length - 1;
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
                    <div className="rounded-full size-[8px]" style={{ backgroundColor: cls.iconColor }} />
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  <Clock size={13} color={isDark ? "#64748b" : "#9CA3AF"} />
                  <span className="text-[12px] text-[#9ca3af] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                    {cls.startTime} - {cls.endTime}
                  </span>
                </div>

                {/* Attendance Buttons — only for today */}
                {isSelectedToday && isPending && (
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

                {/* Past date with no record */}
                {isSelectedPast && isPending && (
                  <div className="flex justify-center pt-1">
                    <div className="bg-[#f8fafc] dark:bg-[rgba(255,255,255,0.03)] rounded-full px-6 h-[40px] flex items-center justify-center gap-2 border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.06)]">
                      <span className="text-[13px] text-[#94a3b8] dark:text-[#475569]" style={{ fontWeight: 500 }}>
                        Not Recorded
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
