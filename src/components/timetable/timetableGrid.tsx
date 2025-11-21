"use client";

import { ClassItem, DAYS } from "@/lib/types";
import { getClassesByDay } from "@/lib/utils";
import ClassCard from "./classcard";

interface TimetableGridProps {
  classes: ClassItem[];
  onEdit: (classItem: ClassItem) => void;
  onDelete: (classItem: ClassItem) => void;
}

export default function TimetableGrid({
  classes,
  onEdit,
  onDelete,
}: TimetableGridProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {DAYS.map((day) => {
          const dayClasses = getClassesByDay(classes, day);

          return (
            <div key={day} className="border rounded-lg p-3 min-h-[200px]">
              <h3 className="font-bold text-gray-900 mb-3 pb-2 border-b">
                {day.substring(0, 3)}
              </h3>
              <div className="space-y-2">
                {dayClasses.map((cls) => (
                  <ClassCard
                    key={cls.id}
                    classItem={cls}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    compact
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
