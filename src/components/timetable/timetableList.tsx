"use client";

import { ClassItem, DAYS } from "@/lib/types";
import { getClassesByDay } from "@/lib/utils";
import ClassCard from "./classcard";

interface TimetableListProps {
  classes: ClassItem[];
  onEdit: (classItem: ClassItem) => void;
  onDelete: (classItem: ClassItem) => void;
}

export default function TimetableList({
  classes,
  onEdit,
  onDelete,
}: TimetableListProps) {
  return (
    <div className="space-y-4">
      {DAYS.map((day) => {
        const dayClasses = getClassesByDay(classes, day);

        if (dayClasses.length === 0) return null;

        return (
          <div key={day} className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">{day}</h3>
            <div className="space-y-3">
              {dayClasses.map((cls) => (
                <ClassCard
                  key={cls.id}
                  classItem={cls}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
