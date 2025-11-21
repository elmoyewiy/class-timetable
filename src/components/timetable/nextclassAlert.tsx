"use client";

import { AlertCircle } from "lucide-react";
import { ClassItem } from "@/lib/types";

interface NextClassAlertProps {
  nextClass: ClassItem;
}

export default function NextClassAlert({ nextClass }: NextClassAlertProps) {
  return (
    <div className="mt-4 bg-indigo-50 border border-indigo-200 rounded-lg p-4 flex items-start gap-3">
      <AlertCircle className="text-indigo-600 flex-shrink-0" size={20} />
      <div>
        <p className="font-semibold text-indigo-900">Next Class</p>
        <p className="text-indigo-700">
          {nextClass.courseName} at {nextClass.startTime}
          {nextClass.location && ` • ${nextClass.location}`}
        </p>
      </div>
    </div>
  );
}
