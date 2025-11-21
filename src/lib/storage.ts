// ============================================
import { ClassItem } from "./types";

const STORAGE_KEY = "class_schedule";

export const loadClasses = (): ClassItem[] => {
  if (typeof window === "undefined") return [];

  try {
    const data = window.localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error loading classes:", error);
    return [];
  }
};

export const saveClasses = (classes: ClassItem[]): void => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(classes));
  } catch (error) {
    console.error("Error saving classes:", error);
  }
};

export const clearAllClasses = (): void => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
};

export const exportScheduleToJSON = (classes: ClassItem[]): void => {
  const dataStr = JSON.stringify(classes, null, 2);
  const dataBlob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `class-schedule-${
    new Date().toISOString().split("T")[0]
  }.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportScheduleToCSV = (classes: ClassItem[]): void => {
  const headers = ["Course Name", "Day", "Start Time", "End Time", "Location"];
  const rows = classes.map((c) => [
    c.courseName,
    c.day,
    c.startTime,
    c.endTime,
    c.location || "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  const dataBlob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `class-schedule-${
    new Date().toISOString().split("T")[0]
  }.csv`;
  link.click();
  URL.revokeObjectURL(url);
};
