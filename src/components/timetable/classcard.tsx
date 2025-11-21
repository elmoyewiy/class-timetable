"use client";

import { Clock, MapPin, Edit, Trash2 } from "lucide-react";
import { ClassItem } from "@/lib/types";

interface ClassCardProps {
  classItem: ClassItem;
  onEdit: (classItem: ClassItem) => void;
  onDelete: (classItem: ClassItem) => void;
  compact?: boolean;
}

export default function ClassCard({
  classItem,
  onEdit,
  onDelete,
  compact = false,
}: ClassCardProps) {
  if (compact) {
    return (
      <div className={`${classItem.color} border-l-4 rounded p-2 text-sm`}>
        <div className="font-semibold truncate">{classItem.courseName}</div>
        <div className="flex items-center gap-1 text-xs mt-1">
          <Clock size={12} />
          {classItem.startTime} - {classItem.endTime}
        </div>
        {classItem.location && (
          <div className="flex items-center gap-1 text-xs mt-1">
            <MapPin size={12} />
            <span className="truncate">{classItem.location}</span>
          </div>
        )}
        <div className="flex gap-1 mt-2">
          <button
            onClick={() => onEdit(classItem)}
            className="p-1 hover:bg-white/50 rounded transition-colors"
            aria-label="Edit class"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={() => onDelete(classItem)}
            className="p-1 hover:bg-white/50 rounded transition-colors"
            aria-label="Delete class"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${classItem.color} border-l-4 rounded-lg p-4 flex items-start justify-between`}
    >
      <div className="flex-1">
        <h4 className="font-bold text-lg">{classItem.courseName}</h4>
        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
          <div className="flex items-center gap-1">
            <Clock size={16} />
            {classItem.startTime} - {classItem.endTime}
          </div>
          {classItem.location && (
            <div className="flex items-center gap-1">
              <MapPin size={16} />
              {classItem.location}
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(classItem)}
          className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          aria-label="Edit class"
        >
          <Edit size={20} />
        </button>
        <button
          onClick={() => onDelete(classItem)}
          className="p-2 hover:bg-white/50 rounded-lg transition-colors"
          aria-label="Delete class"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
}
