import { useState } from "react";
import { useNavigate } from "react-router";
import { useApp } from "../context/AppContext";
import {
  Plus,
  ChevronRight,
  Calculator,
  FlaskConical,
  BookOpen,
  ScrollText,
  Palette,
  Dumbbell,
  Minus,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  calc: Calculator,
  flask: FlaskConical,
  book: BookOpen,
  scroll: ScrollText,
  palette: Palette,
  activity: Dumbbell,
};

const colorMap: Record<string, { bg: string; fg: string; darkBg: string }> = {
  "#2563EB": { bg: "#eff6ff", fg: "#2563EB", darkBg: "rgba(37,99,235,0.1)" },
  "#9333EA": { bg: "#faf5ff", fg: "#9333EA", darkBg: "rgba(147,51,234,0.1)" },
  "#D97706": { bg: "#fffbeb", fg: "#D97706", darkBg: "rgba(217,119,6,0.1)" },
  "#059669": { bg: "#ecfdf5", fg: "#059669", darkBg: "rgba(5,150,105,0.1)" },
  "#DB2777": { bg: "#fdf2f8", fg: "#DB2777", darkBg: "rgba(219,39,119,0.1)" },
  "#EA580C": { bg: "#fff7ed", fg: "#EA580C", darkBg: "rgba(234,88,12,0.1)" },
};

export default function SubjectsPage() {
  const { subjects, settings, deleteSubject } = useApp();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const isDark = settings.darkMode;

  return (
    <div className="flex flex-col items-start w-full min-h-full bg-[#fafafa] dark:bg-[#0a0a0a] pb-[100px]">
      {/* Header */}
      <div className="backdrop-blur-[6px] bg-[rgba(246,247,248,0.8)] dark:bg-[rgba(10,10,10,0.85)] w-full pb-px sticky top-0 z-10 border-b border-[#e2e8f0] dark:border-[rgba(255,255,255,0.06)]">
        <div className="flex flex-col gap-1 px-5 pt-14 pb-4">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] tracking-[0.6px] uppercase text-[#94a3b8] dark:text-[#64748b]" style={{ fontWeight: 600 }}>
                Academic Year 2024
              </span>
              <h1 className="text-[30px] tracking-[-0.75px] text-[#0f172a] dark:text-white m-0" style={{ fontWeight: 700, lineHeight: "36px" }}>
                Subjects
              </h1>
            </div>
            <button
              onClick={() => navigate("/subjects/add")}
              className="bg-[rgba(81,158,236,0.1)] dark:bg-[rgba(96,165,250,0.1)] rounded-full size-[40px] flex items-center justify-center border-none cursor-pointer"
            >
              <Plus size={14} color={isDark ? "#60a5fa" : "#519EEC"} strokeWidth={3} />
            </button>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-[14px] text-[#64748b] dark:text-[#64748b]" style={{ fontWeight: 500 }}>
              Total Subjects: {subjects.length}
            </span>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-transparent border-none text-[14px] text-[#519eec] dark:text-[#60a5fa] cursor-pointer p-0"
              style={{ fontWeight: 500 }}
            >
              {isEditing ? "Done" : "Edit List"}
            </button>
          </div>
        </div>
      </div>

      {/* Subject List */}
      <div className="w-full px-4 pt-4">
        <div className="bg-white dark:bg-[#1a1a1a] rounded-[16px] border border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] shadow-sm dark:shadow-none overflow-hidden">
          {subjects.map((subject, idx) => {
            const percentage =
              subject.totalClasses > 0
                ? Math.round((subject.attended / subject.totalClasses) * 100)
                : 0;
            const Icon = iconMap[subject.iconPath] || Calculator;
            const colors = colorMap[subject.iconColor] || { bg: "#f1f5f9", fg: "#64748b", darkBg: "rgba(100,116,139,0.1)" };

            return (
              <div key={subject.id}>
                <div className="flex items-center">
                  {/* Delete button (edit mode) */}
                  {isEditing && (
                    <button
                      onClick={() => deleteSubject(subject.id)}
                      className="shrink-0 ml-3 bg-[#ef4444] rounded-full size-[24px] flex items-center justify-center border-none cursor-pointer transition-all"
                    >
                      <Minus size={14} color="white" strokeWidth={3} />
                    </button>
                  )}

                  {/* Subject row */}
                  <button
                    onClick={() => {
                      if (!isEditing) navigate(`/subjects/${subject.id}`);
                    }}
                    className={`flex-1 bg-transparent border-none p-0 text-left ${isEditing ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center justify-between px-4 py-5">
                      <div className="flex items-center gap-4">
                        <div
                          className="rounded-full size-[40px] flex items-center justify-center"
                          style={{ backgroundColor: isDark ? colors.darkBg : colors.bg }}
                        >
                          <Icon size={18} color={colors.fg} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[16px] text-[#0f172a] dark:text-white" style={{ fontWeight: 600, lineHeight: "24px" }}>
                            {subject.name}
                          </span>
                          <span className="text-[12px] text-[#64748b] dark:text-[#64748b]" style={{ fontWeight: 400, lineHeight: "16px" }}>
                            Next class: {subject.nextClass}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[14px] text-[#475569] dark:text-[#e2e8f0]" style={{ fontWeight: 600 }}>
                          {percentage}%
                        </span>
                        {!isEditing && <ChevronRight size={10} color={isDark ? "#64748b" : "#CBD5E1"} strokeWidth={3} />}
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="relative h-[3px] bg-[#f1f5f9] dark:bg-[rgba(255,255,255,0.05)]">
                      <div
                        className="absolute top-0 left-0 bottom-0 bg-[#519eec] dark:bg-[#60a5fa] rounded-r-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </button>
                </div>
                {idx < subjects.length - 1 && <div className="border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)]" />}
              </div>
            );
          })}
        </div>

        <p className="text-[13px] text-[#94a3b8] dark:text-[#64748b] text-center mt-4" style={{ fontWeight: 400 }}>
          {isEditing ? "Tap the red button to remove a subject" : "Swipe left on a subject to see more options"}
        </p>
      </div>
    </div>
  );
}
