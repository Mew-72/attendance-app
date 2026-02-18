import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import { ChevronLeft, ChevronRight, Moon, HelpCircle, MessageSquare, Download, Upload } from "lucide-react";
import { useRef } from "react";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { settings, updateSettings, subjects, attendanceRecords, schedule, importData } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDark = settings.darkMode;

  const handleExport = () => {
    const data = {
      subjects,
      schedule,
      attendanceRecords,
      settings,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tico-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.subjects && data.attendanceRecords) {
          importData(data);
          alert("Data imported successfully!");
        } else {
          alert("Invalid backup file. Missing required data.");
        }
      } catch {
        alert("Failed to parse the file. Please select a valid JSON backup.");
      }
    };
    reader.readAsText(file);
    // Reset so the same file can be re-selected
    e.target.value = "";
  };

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#f8f9fa] dark:bg-[#0a0a0a] pb-[100px]">
      {/* Header */}
      <div className="w-full backdrop-blur-[12px] bg-[rgba(246,247,248,0.8)] dark:bg-[rgba(10,10,10,0.85)] sticky top-0 z-10">
        <div className="flex flex-col gap-[7px] px-5 pt-14 pb-4">
          <div className="flex items-center justify-between w-full">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-0 bg-transparent border-none cursor-pointer p-0 text-[#308ce8] dark:text-[#60a5fa]"
            >
              <ChevronLeft size={14} color={isDark ? "#60a5fa" : "#308CE8"} />
              <span className="text-[17px]" style={{ fontWeight: 400 }}>Back</span>
            </button>
            <button
              onClick={() => navigate("/")}
              className="bg-transparent border-none cursor-pointer p-0 text-[#308ce8] dark:text-[#60a5fa] text-[17px]"
              style={{ fontWeight: 600 }}
            >
              Done
            </button>
          </div>
          <h1 className="text-[34px] tracking-[-0.85px] text-black dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "42.5px" }}>
            Settings
          </h1>
        </div>
      </div>

      <div className="w-full px-4 flex flex-col gap-8 pt-2">
        {/* Appearance */}
        <div className="flex flex-col">
          <span className="text-[12px] tracking-[0.6px] uppercase text-[#8e8e93] dark:text-[#64748b] px-4 pb-2" style={{ fontWeight: 500 }}>
            Appearance
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none">
            <div className="flex items-center justify-between p-4 min-h-[52px]">
              <div className="flex items-center gap-3">
                <div className="bg-[#f1f5f9] dark:bg-[rgba(255,255,255,0.06)] rounded-[6px] size-[28px] flex items-center justify-center">
                  <Moon size={15} color={isDark ? "#94a3b8" : "#475569"} />
                </div>
                <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                  Dark Mode
                </span>
              </div>
              <button
                onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                className={`relative w-[48px] h-[28px] rounded-full border-none cursor-pointer transition-colors ${settings.darkMode ? "bg-[#2563eb]" : "bg-[#e2e8f0]"
                  }`}
              >
                <div
                  className={`absolute size-[24px] rounded-full bg-white top-[2px] transition-all shadow-sm ${settings.darkMode ? "right-[2px]" : "left-[2px]"
                    }`}
                  style={{
                    border: settings.darkMode ? "none" : "3px solid #6b7280",
                    boxSizing: "border-box",
                  }}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Attendance Goal */}
        <div className="flex flex-col">
          <span className="text-[12px] tracking-[0.6px] uppercase text-[#8e8e93] dark:text-[#64748b] px-4 pb-2" style={{ fontWeight: 500 }}>
            Attendance Goal
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none p-4">
            <div className="flex items-end justify-between mb-4">
              <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 500 }}>
                Semester Target
              </span>
              <span className="text-[24px] text-[#308ce8] dark:text-[#60a5fa]" style={{ fontWeight: 700, lineHeight: "32px" }}>
                {settings.semesterTarget}%
              </span>
            </div>

            {/* Slider */}
            <div className="relative w-full mb-4">
              <input
                type="range"
                min={50}
                max={100}
                value={settings.semesterTarget}
                onChange={(e) => updateSettings({ semesterTarget: parseInt(e.target.value) })}
                className="w-full h-[6px] appearance-none rounded-full outline-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, ${isDark ? "#60a5fa" : "#308ce8"} ${((settings.semesterTarget - 50) / 50) * 100}%, ${isDark ? "rgba(255,255,255,0.08)" : "#f1f5f9"} ${((settings.semesterTarget - 50) / 50) * 100}%)`,
                }}
              />
            </div>

            <p className="text-[13px] text-[#8e8e93] dark:text-[#64748b] m-0" style={{ fontWeight: 400, lineHeight: "17.88px" }}>
              Set the minimum attendance required for your semester exams. We'll track your progress and notify you if you're below this threshold.
            </p>
          </div>
        </div>

        {/* Data Management */}
        <div className="flex flex-col">
          <span className="text-[12px] tracking-[0.6px] uppercase text-[#8e8e93] dark:text-[#64748b] px-4 pb-2" style={{ fontWeight: 500 }}>
            Data Management
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none overflow-hidden">
            {/* Export */}
            <button
              onClick={handleExport}
              className="w-full flex items-center justify-between p-4 min-h-[52px] bg-transparent border-none cursor-pointer text-left"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#eff6ff] dark:bg-[rgba(59,130,246,0.1)] rounded-[6px] size-[28px] flex items-center justify-center">
                  <Download size={15} color={isDark ? "#60a5fa" : "#308CE8"} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                    Export Data
                  </span>
                  <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                    Save a backup as JSON
                  </span>
                </div>
              </div>
              <ChevronRight size={10} color={isDark ? "#64748b" : "#94A3B8"} strokeWidth={3} />
            </button>

            <div className="border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)]" />

            {/* Import */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-between p-4 min-h-[52px] bg-transparent border-none cursor-pointer text-left"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#f0fdf4] dark:bg-[rgba(22,163,74,0.1)] rounded-[6px] size-[28px] flex items-center justify-center">
                  <Upload size={15} color={isDark ? "#34d399" : "#16A34A"} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                    Import Data
                  </span>
                  <span className="text-[12px] text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 400 }}>
                    Restore from a JSON backup
                  </span>
                </div>
              </div>
              <ChevronRight size={10} color={isDark ? "#64748b" : "#94A3B8"} strokeWidth={3} />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
          </div>
        </div>

        {/* Reminders */}
        <div className="flex flex-col">
          <span className="text-[12px] tracking-[0.6px] uppercase text-[#8e8e93] dark:text-[#64748b] px-4 pb-2" style={{ fontWeight: 500 }}>
            Reminders
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none overflow-hidden">
            {/* Daily Check-in */}
            <div className="flex items-center justify-between p-4 min-h-[52px]">
              <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                Daily Check-in
              </span>
              <button
                onClick={() => updateSettings({ dailyCheckin: !settings.dailyCheckin })}
                className={`relative w-[48px] h-[28px] rounded-full border-none cursor-pointer transition-colors ${settings.dailyCheckin ? "bg-[#2563eb]" : isDark ? "bg-[rgba(255,255,255,0.1)]" : "bg-[#e2e8f0]"
                  }`}
              >
                <div
                  className={`absolute size-[24px] rounded-full bg-white top-[2px] transition-all shadow-sm ${settings.dailyCheckin ? "right-[2px]" : "left-[2px]"
                    }`}
                  style={{
                    border: settings.dailyCheckin ? "none" : `3px solid ${isDark ? "#475569" : "#6b7280"}`,
                    boxSizing: "border-box",
                  }}
                />
                {settings.dailyCheckin && (
                  <svg className="absolute right-[6px] top-[6px]" width="16" height="16" viewBox="0 0 28 28" fill="none">
                    <path d="M11.6667 20.9999L4.66675 13.9999L7.00008 11.6666L11.6667 16.3333L21.0001 6.99992L23.3334 9.33325L11.6667 20.9999Z" fill="white" />
                  </svg>
                )}
              </button>
            </div>

            {/* Time */}
            <div className="border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)]" />
            <div className="flex items-center justify-between p-4 min-h-[52px]">
              <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                Time
              </span>
              <div className="bg-[#f1f5f9] dark:bg-[rgba(255,255,255,0.06)] rounded-[6px] px-3 py-[6px]">
                <span className="text-[17px] text-[#308ce8] dark:text-[#60a5fa]" style={{ fontWeight: 600 }}>
                  {settings.reminderTime}
                </span>
              </div>
            </div>

            {/* Include Weekends */}
            <div className="border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)]" />
            <div className="flex items-center justify-between p-4 min-h-[52px]">
              <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                Include Weekends
              </span>
              <button
                onClick={() => updateSettings({ includeWeekends: !settings.includeWeekends })}
                className={`relative w-[48px] h-[28px] rounded-full border-none cursor-pointer transition-colors ${settings.includeWeekends ? "bg-[#2563eb]" : isDark ? "bg-[rgba(255,255,255,0.1)]" : "bg-[#e2e8f0]"
                  }`}
              >
                <div
                  className={`absolute size-[24px] rounded-full bg-white top-[2px] transition-all shadow-sm ${settings.includeWeekends ? "right-[2px]" : "left-[2px]"
                    }`}
                  style={{
                    border: settings.includeWeekends ? "none" : `3px solid ${isDark ? "#475569" : "#6b7280"}`,
                    boxSizing: "border-box",
                  }}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="flex flex-col">
          <span className="text-[12px] tracking-[0.6px] uppercase text-[#8e8e93] dark:text-[#64748b] px-4 pb-2" style={{ fontWeight: 500 }}>
            Support
          </span>
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 min-h-[52px] bg-transparent border-none cursor-pointer text-left">
              <div className="flex items-center gap-3">
                <div className="bg-[#eff6ff] dark:bg-[rgba(59,130,246,0.1)] rounded-[4px] size-[28px] flex items-center justify-center">
                  <HelpCircle size={16} color={isDark ? "#60a5fa" : "#308CE8"} />
                </div>
                <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                  Help Center
                </span>
              </div>
              <ChevronRight size={10} color={isDark ? "#64748b" : "#94A3B8"} strokeWidth={3} />
            </button>

            <div className="border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)]" />

            <button className="w-full flex items-center justify-between p-4 min-h-[52px] bg-transparent border-none cursor-pointer text-left">
              <div className="flex items-center gap-3">
                <div className="bg-[#f0fdf4] dark:bg-[rgba(22,163,74,0.1)] rounded-[4px] size-[28px] flex items-center justify-center">
                  <MessageSquare size={16} color={isDark ? "#34d399" : "#16A34A"} />
                </div>
                <span className="text-[17px] text-black dark:text-white" style={{ fontWeight: 400 }}>
                  FAQ
                </span>
              </div>
              <ChevronRight size={10} color={isDark ? "#64748b" : "#94A3B8"} strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* Log Out */}
        <div className="flex flex-col gap-8">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-[12px] border border-[rgba(0,0,0,0.05)] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none">
            <button className="w-full flex items-center justify-center p-4 min-h-[52px] bg-transparent border-none cursor-pointer">
              <span className="text-[17px] text-[#ff3b30] text-center" style={{ fontWeight: 500 }}>
                Log Out
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-1 items-center pb-4">
            <span className="text-[13px] text-[#8e8e93] dark:text-[#64748b] text-center" style={{ fontWeight: 500 }}>
              Tico v1.0.0
            </span>
            <span className="text-[11px] text-[#cbd5e1] dark:text-[#475569] text-center" style={{ fontWeight: 400 }}>
              Build 1
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
