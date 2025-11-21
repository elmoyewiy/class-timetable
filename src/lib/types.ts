export interface ClassItem {
  id: string;
  courseName: string;
  day: string;
  startTime: string;
  endTime: string;
  location?: string;
  color: string;
}

export interface FormData {
  courseName: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
}

export interface ValidationErrors {
  courseName?: string;
  day?: string;
  startTime?: string;
  endTime?: string;
}

export type ViewMode = "grid" | "list";

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type DayOfWeek = (typeof DAYS)[number];
