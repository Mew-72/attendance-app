import { useParams, useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { ChevronLeft, Calendar, Plus, Pencil } from "lucide-react";
import { useState } from "react";

export default function SubjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { subjects, attendanceRecords, addAttendanceRecord, updateSubject, settings } = useApp();
  const [showMarkModal, setShowMarkModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const subject = subjects.find((s) => s.id === id);
  const isDark = settings.darkMode;

  if (!subject) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-[#94a3b8] dark:text-[#64748b]">Subject not found</p>
      </div>
    );
  }

  const percentage =
    subject.totalClasses > 0
      ? Math.round((subject.attended / subject.totalClasses) * 100)
      : 0;
  const missed = subject.totalClasses - subject.attended;
  const requiredForGoal = Math.ceil((subject.goal / 100) * subject.totalClasses);
  const canMiss = subject.attended - requiredForGoal;
  const isSafe = percentage >= subject.goal;

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const subjectRecords = attendanceRecords
    .filter((r) => r.subjectId === id)
    .map((r) => {
      const d = new Date(r.date + "T00:00:00");
      return {
        ...r,
        displayDate: `${monthNames[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`,
        dayOfWeek: dayNames[d.getDay()],
      };
    })
    .slice(0, 4);

  // Circle progress
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const handleMarkAttendance = (status: "present" | "absent") => {
    addAttendanceRecord(subject.id, status);
    setShowMarkModal(false);
  };

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#fafafa] dark:bg-[#0a0a0a] relative">
      {/* Header */}
      <div className="w-full flex items-center justify-between px-5 pt-10 pb-4 bg-[#fafafa] dark:bg-[#0a0a0a] sticky top-0 z-10">
        <button
          onClick={() => navigate("/subjects")}
          className="flex items-center gap-1 bg-transparent border-none cursor-pointer p-0 text-[#308ce8] dark:text-[#60a5fa]"
        >
          <ChevronLeft size={14} color={isDark ? "#60a5fa" : "#308CE8"} />
          <span className="text-[17px]" style={{ fontWeight: 400 }}>Subjects</span>
        </button>
        <button
          onClick={() => setShowEditModal(true)}
          className="flex items-center gap-[6px] bg-transparent border-none cursor-pointer p-0 text-[#308ce8] dark:text-[#60a5fa]"
        >
          <Pencil size={14} color={isDark ? "#60a5fa" : "#308CE8"} />
          <span className="text-[15px]" style={{ fontWeight: 500 }}>Edit</span>
        </button>
      </div>

      {/* Circle Progress */}
      <div className="w-full flex justify-center py-8">
        <div className="relative size-[180px]">
          <svg className="size-full -rotate-90" viewBox="0 0 180 180">
            <circle
              cx="90"
              cy="90"
              r={radius}
              stroke={isDark ? "rgba(255,255,255,0.06)" : "#e2e8f0"}
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="90"
              cy="90"
              r={radius}
              stroke="#2563EB"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: "stroke-dashoffset 0.5s ease" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[42px] text-[#0f172a] dark:text-white" style={{ fontWeight: 700, lineHeight: "42px" }}>
              {percentage}%
            </span>
            <span className="text-[11px] tracking-[1.1px] uppercase text-[#94a3b8] dark:text-[#64748b] mt-1" style={{ fontWeight: 600 }}>
              Attendance
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="w-full px-5 grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none p-4">
          <span className="text-[11px] tracking-[0.55px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
            Attended
          </span>
          <div className="text-[32px] text-[#0f172a] dark:text-white mt-1" style={{ fontWeight: 700, lineHeight: "40px" }}>
            {subject.attended}
          </div>
        </div>
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[20px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none p-4">
          <span className="text-[11px] tracking-[0.55px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
            Missed
          </span>
          <div className="text-[32px] text-[#0f172a] dark:text-white mt-1" style={{ fontWeight: 700, lineHeight: "40px" }}>
            {missed}
          </div>
        </div>
        <div
          className="rounded-[20px] border p-4"
          style={{
            backgroundColor: isDark ? "rgba(16,185,129,0.08)" : "#ecfdf5",
            borderColor: isDark ? "rgba(16,185,129,0.15)" : "#d1fae5",
          }}
        >
          <span className="text-[11px] tracking-[0.55px] uppercase" style={{ fontWeight: 600, color: isDark ? "#34d399" : "#059669" }}>
            Can Miss
          </span>
          <div className="text-[32px] dark:text-white mt-1" style={{ fontWeight: 700, lineHeight: "40px", color: isDark ? "white" : "#0f172a" }}>
            {canMiss > 0 ? `${canMiss} more` : "0"}
          </div>
        </div>
        <div
          className="rounded-[20px] border p-4"
          style={{
            backgroundColor: isSafe
              ? (isDark ? "rgba(16,185,129,0.08)" : "#f0fdf4")
              : (isDark ? "rgba(239,68,68,0.08)" : "#fef2f2"),
            borderColor: isSafe
              ? (isDark ? "rgba(16,185,129,0.15)" : "#bbf7d0")
              : (isDark ? "rgba(239,68,68,0.15)" : "#fecaca"),
          }}
        >
          <span
            className="text-[11px] tracking-[0.55px] uppercase"
            style={{ fontWeight: 600, color: isSafe ? (isDark ? "#34d399" : "#059669") : "#EF4444" }}
          >
            Status
          </span>
          <div className="flex items-center gap-2 mt-1">
            <div
              className="rounded-full size-[8px]"
              style={{ backgroundColor: isSafe ? (isDark ? "#34d399" : "#059669") : "#EF4444" }}
            />
            <span className="text-[32px]" style={{ fontWeight: 700, lineHeight: "40px", color: isDark ? "white" : "#0f172a" }}>
              {isSafe ? "Safe" : "At Risk"}
            </span>
          </div>
        </div>
      </div>

      {/* Recent History */}
      <div className="w-full px-5 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[18px] text-[#0f172a] dark:text-white m-0" style={{ fontWeight: 700 }}>
            Recent History
          </h3>
        </div>

        <div className="flex flex-col gap-3">
          {subjectRecords.map((record) => (
            <div
              key={record.id}
              className="bg-white dark:bg-[#1a1a1a] rounded-[16px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none px-4 py-3 flex items-center"
            >
              <div className="mr-3">
                <div
                  className="rounded-full size-[36px] flex items-center justify-center"
                  style={{
                    backgroundColor: record.status === "present"
                      ? (isDark ? "rgba(16,185,129,0.1)" : "#f0fdf4")
                      : (isDark ? "rgba(239,68,68,0.1)" : "#fef2f2"),
                  }}
                >
                  {record.status === "present" ? (
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M8.6 14.6L15.65 7.55L14.25 6.15L8.6 11.8L5.75 8.95L4.35 10.35L8.6 14.6ZM10 20C8.62 20 7.32 19.74 6.1 19.21C4.88 18.69 3.83 17.98 2.93 17.08C2.03 16.18 1.31 15.12 0.79 13.9C0.26 12.68 0 11.38 0 10C0 8.62 0.26 7.32 0.79 6.1C1.31 4.88 2.03 3.83 2.93 2.93C3.83 2.03 4.88 1.31 6.1 0.79C7.32 0.26 8.62 0 10 0C11.38 0 12.68 0.26 13.9 0.79C15.12 1.31 16.18 2.03 17.08 2.93C17.98 3.83 18.69 4.88 19.21 6.1C19.74 7.32 20 8.62 20 10C20 11.38 19.74 12.68 19.21 13.9C18.69 15.12 17.98 16.18 17.08 17.08C16.18 17.98 15.12 18.69 13.9 19.21C12.68 19.74 11.38 20 10 20Z"
                        fill={isDark ? "#34d399" : "#059669"}
                      />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path
                        d="M6.4 15L10 11.4L13.6 15L15 13.6L11.4 10L15 6.4L13.6 5L10 8.6L6.4 5L5 6.4L8.6 10L5 13.6L6.4 15ZM10 20C8.62 20 7.32 19.74 6.1 19.21C4.88 18.69 3.83 17.98 2.93 17.08C2.03 16.18 1.31 15.12 0.79 13.9C0.26 12.68 0 11.38 0 10C0 8.62 0.26 7.32 0.79 6.1C1.31 4.88 2.03 3.83 2.93 2.93C3.83 2.03 4.88 1.31 6.1 0.79C7.32 0.26 8.62 0 10 0C11.38 0 12.68 0.26 13.9 0.79C15.12 1.31 16.18 2.03 17.08 2.93C17.98 3.83 18.69 4.88 19.21 6.1C19.74 7.32 20 8.62 20 10C20 11.38 19.74 12.68 19.21 13.9C18.69 15.12 17.98 16.18 17.08 17.08C16.18 17.98 15.12 18.69 13.9 19.21C12.68 19.74 11.38 20 10 20Z"
                        fill="#EF4444"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <div className="flex-1">
                <span className="text-[14px] text-[#0f172a] dark:text-white block" style={{ fontWeight: 600 }}>
                  {record.displayDate}
                </span>
                <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                  {record.dayOfWeek} &bull; {record.time}
                </span>
              </div>
              <div
                className="rounded-[6px] px-3 py-1"
                style={{
                  backgroundColor: record.status === "present"
                    ? (isDark ? "rgba(16,185,129,0.1)" : "#ecfdf5")
                    : (isDark ? "rgba(239,68,68,0.1)" : "#fef2f2"),
                }}
              >
                <span
                  className="text-[11px] tracking-[-0.275px] uppercase"
                  style={{
                    fontWeight: 700,
                    color: record.status === "present" ? (isDark ? "#34d399" : "#059669") : "#EF4444",
                  }}
                >
                  {record.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mark Attendance Modal */}
      {showMarkModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-t-[24px] w-full max-w-[448px] p-6 pb-10">
            <h3 className="text-[18px] text-[#0f172a] dark:text-white text-center mb-6 m-0" style={{ fontWeight: 700 }}>
              Mark Attendance for {subject.name}
            </h3>
            <div className="flex gap-3">
              <button
                onClick={() => handleMarkAttendance("present")}
                className="flex-1 bg-[#ecfdf5] dark:bg-[rgba(16,185,129,0.1)] border-none rounded-[16px] py-4 cursor-pointer text-[16px]"
                style={{ fontWeight: 600, color: isDark ? "#34d399" : "#059669" }}
              >
                Present
              </button>
              <button
                onClick={() => handleMarkAttendance("absent")}
                className="flex-1 bg-[#fef2f2] dark:bg-[rgba(239,68,68,0.1)] border-none rounded-[16px] py-4 cursor-pointer text-[16px]"
                style={{ fontWeight: 600, color: "#EF4444" }}
              >
                Absent
              </button>
            </div>
            <button
              onClick={() => setShowMarkModal(false)}
              className="w-full mt-3 bg-transparent border rounded-[16px] py-3 cursor-pointer text-[14px]"
              style={{
                fontWeight: 500,
                color: isDark ? "#94a3b8" : "#64748b",
                borderColor: isDark ? "rgba(255,255,255,0.06)" : "#e2e8f0",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Edit Classes Modal */}
      {showEditModal && (
        <EditClassesModal
          subject={subject}
          isDark={isDark}
          onSave={(attended, total) => {
            updateSubject(subject.id, { attended, totalClasses: total });
            setShowEditModal(false);
          }}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
}

// Separate component so it can manage its own local state
function EditClassesModal({
  subject,
  isDark,
  onSave,
  onClose,
}: {
  subject: { name: string; attended: number; totalClasses: number };
  isDark: boolean;
  onSave: (attended: number, total: number) => void;
  onClose: () => void;
}) {
  const [attended, setAttended] = useState(subject.attended);
  const [total, setTotal] = useState(subject.totalClasses);

  const handleSave = () => {
    const safeTotal = Math.max(0, total);
    const safeAttended = Math.max(0, Math.min(attended, safeTotal));
    onSave(safeAttended, safeTotal);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center" onClick={onClose}>
      <div
        className="bg-white dark:bg-[#1a1a1a] rounded-t-[24px] w-full max-w-[448px] p-6 pb-10"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-[18px] text-[#0f172a] dark:text-white text-center mb-6 m-0" style={{ fontWeight: 700 }}>
          Edit {subject.name}
        </h3>

        <div className="flex flex-col gap-5">
          {/* Attended */}
          <div className="flex flex-col gap-2">
            <label className="text-[12px] tracking-[0.6px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
              Classes Attended
            </label>
            <div className="flex items-center gap-3">
              {/* <button
                onClick={() => setAttended((v) => Math.max(0, v - 1))}
                className="size-[44px] rounded-[14px] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] bg-white dark:bg-[#0a0a0a] flex items-center justify-center cursor-pointer text-[20px] text-[#0f172a] dark:text-white"
                style={{ fontWeight: 600 }}
              >
                −
              </button> */}
              <input
                type="number"
                value={attended}
                onChange={(e) => setAttended(Math.max(0, parseInt(e.target.value) || 0))}
                className="flex-1 text-center text-[24px] bg-[#f8fafc] dark:bg-[#0a0a0a] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] rounded-[14px] py-3 text-[#0f172a] dark:text-white outline-none"
                style={{ fontWeight: 700 }}
              />
              {/* <button
                onClick={() => setAttended((v) => Math.min(v + 1, total))}
                className="size-[44px] rounded-[14px] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] bg-white dark:bg-[#0a0a0a] flex items-center justify-center cursor-pointer text-[20px] text-[#0f172a] dark:text-white"
                style={{ fontWeight: 600 }}
              >
                +
              </button> */}
            </div>
          </div>

          {/* Total */}
          <div className="flex flex-col gap-2">
            <label className="text-[12px] tracking-[0.6px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
              Total Classes
            </label>
            <div className="flex items-center gap-3">
              {/* <button
                onClick={() => setTotal((v) => Math.max(attended, v - 1))}
                className="size-[44px] rounded-[14px] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] bg-white dark:bg-[#0a0a0a] flex items-center justify-center cursor-pointer text-[20px] text-[#0f172a] dark:text-white"
                style={{ fontWeight: 600 }}
              >
                −
              </button> */}
              <input
                type="number"
                value={total}
                onChange={(e) => setTotal(Math.max(0, parseInt(e.target.value) || 0))}
                className="flex-1 text-center text-[24px] bg-[#f8fafc] dark:bg-[#0a0a0a] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] rounded-[14px] py-3 text-[#0f172a] dark:text-white outline-none"
                style={{ fontWeight: 700 }}
              />
              {/* <button
                onClick={() => setTotal((v) => v + 1)}
                className="size-[44px] rounded-[14px] border border-[#e2e8f0] dark:border-[rgba(255,255,255,0.1)] bg-white dark:bg-[#0a0a0a] flex items-center justify-center cursor-pointer text-[20px] text-[#0f172a] dark:text-white"
                style={{ fontWeight: 600 }}
              >
                +
              </button> */}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 bg-transparent border rounded-[16px] py-4 cursor-pointer text-[16px]"
            style={{
              fontWeight: 500,
              color: isDark ? "#94a3b8" : "#64748b",
              borderColor: isDark ? "rgba(255,255,255,0.06)" : "#e2e8f0",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-[#2563EB] border-none rounded-[16px] py-4 cursor-pointer text-[16px] text-white"
            style={{ fontWeight: 600 }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
