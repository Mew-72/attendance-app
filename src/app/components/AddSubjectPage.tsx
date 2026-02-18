import { useState } from "react";
import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { Info } from "lucide-react";

const goalPresets = [65, 75, 85, 90];
const iconOptions = [
  { path: "calc", color: "#2563EB", bg: "#eff6ff" },
  { path: "flask", color: "#9333EA", bg: "#faf5ff" },
  { path: "book", color: "#D97706", bg: "#fffbeb" },
  { path: "scroll", color: "#059669", bg: "#ecfdf5" },
  { path: "palette", color: "#DB2777", bg: "#fdf2f8" },
  { path: "activity", color: "#EA580C", bg: "#fff7ed" },
];

export default function AddSubjectPage() {
  const navigate = useNavigate();
  const { addSubject, settings } = useApp();
  const [name, setName] = useState("");
  const [totalClasses, setTotalClasses] = useState(0);
  const [attended, setAttended] = useState(0);
  const [goal, setGoal] = useState(75);

  const isValid = name.trim().length > 0;
  const isDark = settings.darkMode;

  const handleDone = () => {
    if (!isValid) return;
    const randomIcon = iconOptions[Math.floor(Math.random() * iconOptions.length)];
    addSubject({
      name: name.trim(),
      iconColor: randomIcon.color,
      iconBg: randomIcon.bg,
      iconPath: randomIcon.path,
      totalClasses,
      attended,
      goal,
      nextClass: "TBD",
    });
    navigate("/subjects");
  };

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#fafafa] dark:bg-[#0a0a0a]">
      {/* Header */}
      <div className="w-full flex items-center justify-between px-5 pt-10 pb-4 bg-[rgba(255,255,255,0.8)] dark:bg-[rgba(10,10,10,0.85)] backdrop-blur-[6px] sticky top-0 z-10 border-b border-[#f3f4f6] dark:border-[rgba(255,255,255,0.06)]">
        <button
          onClick={() => navigate(-1)}
          className="bg-transparent border-none cursor-pointer p-0 text-[#308ce8] dark:text-[#60a5fa] text-[17px]"
          style={{ fontWeight: 400 }}
        >
          Cancel
        </button>
        <span className="text-[17px] text-[#0e141b] dark:text-white" style={{ fontWeight: 600, letterSpacing: "-0.425px" }}>
          Add Subject
        </span>
        <button
          onClick={handleDone}
          className="bg-transparent border-none cursor-pointer p-0 text-[17px]"
          style={{
            fontWeight: 600,
            color: isValid ? (isDark ? "#60a5fa" : "#308ce8") : (isDark ? "rgba(96,165,250,0.4)" : "rgba(48,140,232,0.4)"),
          }}
        >
          Done
        </button>
      </div>

      <div className="w-full px-5 pt-8 flex flex-col gap-6">
        {/* Subject Name */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] tracking-[0.65px] uppercase text-[#6b7280] dark:text-[#64748b] px-1" style={{ fontWeight: 500 }}>
            Subject Details
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[#e5e7eb] dark:border-[rgba(255,255,255,0.06)] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03)] dark:shadow-none p-4">
            <label className="text-[14px] text-[#9ca3af] dark:text-[#64748b] block mb-1" style={{ fontWeight: 500, lineHeight: "21px" }}>
              Subject Name
            </label>
            <input
              type="text"
              placeholder="e.g. Economics"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-none outline-none text-[18px] text-[#0f172a] dark:text-white bg-transparent p-0 placeholder:text-[#d1d5db] dark:placeholder:text-[#475569]"
              style={{ fontWeight: 400, lineHeight: "normal" }}
            />
          </div>
        </div>

        {/* Attendance History */}
        <div className="flex flex-col gap-2">
          <span className="text-[13px] tracking-[0.65px] uppercase text-[#6b7280] dark:text-[#64748b] px-1" style={{ fontWeight: 500 }}>
            Attendance History
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[#e5e7eb] dark:border-[rgba(255,255,255,0.06)] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.03)] dark:shadow-none overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <span className="text-[14px] text-[#6b7280] dark:text-[#94a3b8]" style={{ fontWeight: 400 }}>
                Total Classes Conducted
              </span>
              <input
                type="number"
                value={totalClasses}
                onChange={(e) => setTotalClasses(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-[60px] text-right border-none outline-none text-[18px] bg-transparent p-0"
                style={{ fontWeight: 500, color: totalClasses > 0 ? (isDark ? "#e2e8f0" : "#0f172a") : (isDark ? "#475569" : "#d1d5db") }}
              />
            </div>
            <div className="border-t border-[#f3f4f6] dark:border-[rgba(255,255,255,0.06)]" />
            <div className="flex items-center justify-between p-4">
              <span className="text-[14px] text-[#6b7280] dark:text-[#94a3b8]" style={{ fontWeight: 400 }}>
                Classes Attended
              </span>
              <input
                type="number"
                value={attended}
                onChange={(e) => setAttended(Math.max(0, Math.min(totalClasses, parseInt(e.target.value) || 0)))}
                className="w-[60px] text-right border-none outline-none text-[18px] bg-transparent p-0"
                style={{ fontWeight: 500, color: attended > 0 ? (isDark ? "#e2e8f0" : "#0f172a") : (isDark ? "#475569" : "#d1d5db") }}
              />
            </div>
          </div>
        </div>

        {/* Attendance Goal */}
        <div className="flex flex-col gap-4 pt-4">
          <div className="flex items-end justify-between px-1">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] tracking-[0.65px] uppercase text-[#6b7280] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
                Attendance Goal
              </span>
              <span className="text-[14px] text-[#9ca3af] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                Minimum target for this subject
              </span>
            </div>
            <span className="text-[30px] text-[#308ce8] dark:text-[#60a5fa]" style={{ fontWeight: 700, lineHeight: "36px" }}>
              {goal}%
            </span>
          </div>

          {/* Slider */}
          <div className="w-full px-1">
            <input
              type="range"
              min={50}
              max={100}
              value={goal}
              onChange={(e) => setGoal(parseInt(e.target.value))}
              className="w-full h-[8px] appearance-none rounded-full outline-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, ${isDark ? "#60a5fa" : "#308ce8"} ${((goal - 50) / 50) * 100}%, ${isDark ? "rgba(255,255,255,0.08)" : "#e5e7eb"} ${((goal - 50) / 50) * 100}%)`,
              }}
            />
          </div>

          {/* Preset Pills */}
          <div className="flex gap-2 items-center justify-center pt-2">
            {goalPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => setGoal(preset)}
                className={`rounded-full px-[17px] py-[7px] border cursor-pointer text-[13px] ${goal === preset
                    ? isDark
                      ? "bg-[rgba(96,165,250,0.1)] border-[rgba(96,165,250,0.2)] text-[#60a5fa]"
                      : "bg-[rgba(48,140,232,0.1)] border-[rgba(48,140,232,0.2)] text-[#308ce8]"
                    : isDark
                      ? "bg-[#1a1a1a] border-[rgba(255,255,255,0.06)] text-[#94a3b8]"
                      : "bg-white border-[#e5e7eb] text-[#6b7280]"
                  }`}
                style={{ fontWeight: goal === preset ? 600 : 500 }}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Info Tip */}
        <div className="bg-[rgba(48,140,232,0.05)] dark:bg-[rgba(96,165,250,0.05)] rounded-[12px] border border-[rgba(48,140,232,0.1)] dark:border-[rgba(96,165,250,0.1)] p-4 flex items-start gap-3 mt-2">
          <Info size={18} color={isDark ? "#60a5fa" : "#308CE8"} className="shrink-0 mt-0.5" />
          <p className="text-[13px] text-[#4e7397] dark:text-[#94a3b8] m-0" style={{ fontWeight: 400, lineHeight: "21px" }}>
            You can always update these numbers later from the subject details page.
          </p>
        </div>
      </div>
    </div>
  );
}
