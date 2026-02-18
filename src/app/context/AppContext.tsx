import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from "react";
import mockData from "../../data/mockData.json";

// ---------- Types ----------

export interface Subject {
  id: string;
  name: string;
  iconColor: string;
  iconBg: string;
  iconPath: string;
  totalClasses: number;
  attended: number;
  goal?: number;
  nextClass: string;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  date: string;
  time: string;
  status: "present" | "absent";
}

export interface ScheduleEntry {
  id: string;
  subjectId: string;
  day: string;
  startTime: string;
  endTime: string;
  room: string;
}

export interface TodayClass {
  id: string;
  subjectId: string;
  name: string;
  room: string;
  startTime: string;
  endTime: string;
  iconColor: string;
  iconBg: string;
  iconPath: string;
  status: "present" | "absent" | "pending" | "marked";
}

interface AppState {
  subjects: Subject[];
  attendanceRecords: AttendanceRecord[];
  todayClasses: TodayClass[];
  schedule: ScheduleEntry[];
  settings: {
    darkMode: boolean;
    semesterTarget: number;
    dailyCheckin: boolean;
    reminderTime: string;
    includeWeekends: boolean;
  };
  addSubject: (subject: Omit<Subject, "id">) => void;
  deleteSubject: (id: string) => void;
  updateSubject: (id: string, updates: Partial<Subject>) => void;
  markAttendance: (classId: string, status: "present" | "absent") => void;
  addAttendanceRecord: (subjectId: string, status: "present" | "absent") => void;
  updateSettings: (settings: Partial<AppState["settings"]>) => void;
  importData: (data: { subjects?: Subject[]; attendanceRecords?: AttendanceRecord[]; settings?: Partial<AppState["settings"]> }) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

// ---------- Load initial data from JSON ----------

const initialSubjects: Subject[] = mockData.subjects as Subject[];
const initialSchedule: ScheduleEntry[] = mockData.schedule as ScheduleEntry[];
const initialRecords: AttendanceRecord[] = mockData.attendanceRecords as AttendanceRecord[];

// ---------- Helpers ----------

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatTime12(time24: string): string {
  const [h, m] = time24.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${hour12.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
}

function buildTodayClasses(schedule: ScheduleEntry[], subjects: Subject[]): TodayClass[] {
  const todayDayName = dayNames[new Date().getDay()];
  const todayEntries = schedule.filter((s) => s.day === todayDayName);

  // Sort by start time
  todayEntries.sort((a, b) => a.startTime.localeCompare(b.startTime));

  return todayEntries
    .map((entry) => {
      const subject = subjects.find((s) => s.id === entry.subjectId);
      if (!subject) return null; // subject was deleted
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
        status: "pending" as const,
      };
    })
    .filter((c): c is NonNullable<typeof c> => c !== null);
}

function loadSettings() {
  try {
    const saved = localStorage.getItem("attendance-settings");
    if (saved) {
      return JSON.parse(saved);
    }
  } catch { }
  return null;
}

// ---------- Provider ----------

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Load initial data from localStorage or fallback to JSON
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const saved = localStorage.getItem("attendance-subjects");
      return saved ? JSON.parse(saved) : initialSubjects;
    } catch {
      return initialSubjects;
    }
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    try {
      const saved = localStorage.getItem("attendance-records");
      return saved ? JSON.parse(saved) : initialRecords;
    } catch {
      return initialRecords;
    }
  });

  const [schedule] = useState<ScheduleEntry[]>(initialSchedule); // Schedule is static for now
  const [todayStatuses, setTodayStatuses] = useState<Record<string, TodayClass["status"]>>({});

  const [settings, setSettings] = useState(() => {
    const saved = loadSettings();
    return {
      darkMode: saved?.darkMode ?? true,
      semesterTarget: saved?.semesterTarget ?? 75,
      dailyCheckin: saved?.dailyCheckin ?? true,
      reminderTime: saved?.reminderTime ?? "09:00 AM",
      includeWeekends: saved?.includeWeekends ?? false,
    };
  });

  // Derive todayClasses from schedule + subjects + statuses
  const todayClasses = useMemo(() => {
    const classes = buildTodayClasses(schedule, subjects);
    return classes.map((c) => ({
      ...c,
      status: todayStatuses[c.id] ?? c.status,
    }));
  }, [schedule, subjects, todayStatuses]);

  // Persist data to localStorage
  useEffect(() => {
    localStorage.setItem("attendance-subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("attendance-records", JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  useEffect(() => {
    localStorage.setItem("attendance-settings", JSON.stringify(settings));
  }, [settings]);

  const addSubject = useCallback((subject: Omit<Subject, "id">) => {
    const id = Date.now().toString();
    setSubjects((prev) => [...prev, { ...subject, id }]);
  }, []);

  const deleteSubject = useCallback((id: string) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const updateSubject = useCallback((id: string, updates: Partial<Subject>) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  }, []);

  const markAttendance = useCallback((classId: string, status: "present" | "absent") => {
    // Prevent double-marking
    setTodayStatuses((prev) => {
      if (prev[classId]) return prev; // already marked
      return { ...prev, [classId]: status === "present" ? "marked" : "absent" };
    });

    // Find the subjectId from the schedule
    const entry = initialSchedule.find((s) => s.id === classId);
    if (!entry) return;

    // Update subject counts
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id === entry.subjectId) {
          return {
            ...s,
            totalClasses: s.totalClasses + 1,
            attended: status === "present" ? s.attended + 1 : s.attended,
          };
        }
        return s;
      })
    );

    // Add attendance record
    const now = new Date();
    const record: AttendanceRecord = {
      id: `r${Date.now()}`,
      subjectId: entry.subjectId,
      date: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
      status,
    };
    setAttendanceRecords((prev) => [record, ...prev]);
  }, []);

  const addAttendanceRecord = useCallback((subjectId: string, status: "present" | "absent") => {
    const now = new Date();
    const record: AttendanceRecord = {
      id: `r${Date.now()}`,
      subjectId,
      date: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
      time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }),
      status,
    };
    setAttendanceRecords((prev) => [record, ...prev]);
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id === subjectId) {
          return {
            ...s,
            totalClasses: s.totalClasses + 1,
            attended: status === "present" ? s.attended + 1 : s.attended,
          };
        }
        return s;
      })
    );
  }, []);

  const updateSettings = useCallback((newSettings: Partial<typeof settings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const importData = useCallback((data: { subjects?: Subject[]; attendanceRecords?: AttendanceRecord[]; settings?: Partial<typeof settings> }) => {
    if (data.subjects) setSubjects(data.subjects);
    if (data.attendanceRecords) setAttendanceRecords(data.attendanceRecords);
    if (data.settings) setSettings((prev) => ({ ...prev, ...data.settings }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        subjects,
        attendanceRecords,
        todayClasses,
        schedule,
        settings,
        addSubject,
        deleteSubject,
        updateSubject,
        markAttendance,
        addAttendanceRecord,
        updateSettings,
        importData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
