"use client";

import { FormData, ValidationErrors, DAYS } from "@/lib/types";

interface ClassFormProps {
  formData: FormData;
  formErrors: ValidationErrors;
  isEditing: boolean;
  onChange: (data: FormData) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export default function ClassForm({
  formData,
  formErrors,
  isEditing,
  onChange,
  onSubmit,
  onCancel,
}: ClassFormProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        {isEditing ? "Edit Class" : "Add New Class"}
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Course Name *
          </label>
          <input
            type="text"
            value={formData.courseName}
            onChange={(e) =>
              onChange({ ...formData, courseName: e.target.value })
            }
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
              formErrors.courseName ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="e.g., Data Structures"
          />
          {formErrors.courseName && (
            <p className="text-red-500 text-sm mt-1">{formErrors.courseName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Day *
            </label>
            <select
              value={formData.day}
              onChange={(e) => onChange({ ...formData, day: e.target.value })}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                formErrors.day ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">Select a day</option>
              {DAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
            {formErrors.day && (
              <p className="text-red-500 text-sm mt-1">{formErrors.day}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                onChange({ ...formData, location: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="e.g., Room 301"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Time *
            </label>
            <input
              type="time"
              value={formData.startTime}
              onChange={(e) =>
                onChange({ ...formData, startTime: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                formErrors.startTime ? "border-red-500" : "border-gray-300"
              }`}
            />
            {formErrors.startTime && (
              <p className="text-red-500 text-sm mt-1">
                {formErrors.startTime}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Time *
            </label>
            <input
              type="time"
              value={formData.endTime}
              onChange={(e) =>
                onChange({ ...formData, endTime: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
                formErrors.endTime ? "border-red-500" : "border-gray-300"
              }`}
            />
            {formErrors.endTime && (
              <p className="text-red-500 text-sm mt-1">{formErrors.endTime}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <button
            onClick={onSubmit}
            className="flex-1 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
          >
            {isEditing ? "Update Class" : "Add Class"}
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
