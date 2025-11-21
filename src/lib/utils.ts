import { ClassItem, DAYS } from "./types";

export const COLORS = [
  "bg-blue-100 border-blue-300 text-blue-900",
  "bg-purple-100 border-purple-300 text-purple-900",
  "bg-green-100 border-green-300 text-green-900",
  "bg-yellow-100 border-yellow-300 text-yellow-900",
  "bg-pink-100 border-pink-300 text-pink-900",
  "bg-indigo-100 border-indigo-300 text-indigo-900",
  "bg-red-100 border-red-300 text-red-900",
];

export const getNextClass = (classes: ClassItem[]): ClassItem | null => {
  const now = new Date();
  const currentDay = DAYS[now.getDay() === 0 ? 6 : now.getDay() - 1];
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const todayClasses = classes
    .filter((c) => c.day === currentDay)
    .map((c) => {
      const [h, m] = c.startTime.split(":").map(Number);
      return { ...c, startMinutes: h * 60 + m };
    })
    .filter((c) => c.startMinutes > currentTime)
    .sort((a, b) => a.startMinutes - b.startMinutes);

  return todayClasses[0] || null;
};

export const formatTime = (time: string): string => {
  const [hours, minutes] = time.split(":");
  const h = parseInt(hours);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayHour = h % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export const sortClassesByTime = (classes: ClassItem[]): ClassItem[] => {
  return [...classes].sort((a, b) => a.startTime.localeCompare(b.startTime));
};

export const getClassesByDay = (
  classes: ClassItem[],
  day: string
): ClassItem[] => {
  return sortClassesByTime(classes.filter((c) => c.day === day));
};
