"use client";

import { useState, useEffect } from "react";
import { Plus, Calendar, Download, Trash2 } from "lucide-react";
import { ClassItem, FormData, ViewMode } from "@/lib/types";
import { loadClasses, saveClasses, exportScheduleToJSON } from "@/lib/storage";
import { validateClass } from "@/lib/validation";
import { getNextClass, COLORS } from "@/lib/utils";
import ClassForm from "../components/timetable/classform";
import TimetableGrid from "../components/timetable/timetableGrid";
import TimetableList from "../components/timetable/timetableList";
import DeleteDialog from "../components/timetable/deleteDialog";
import NextClassAlert from "../components/timetable/nextclassAlert";

export default function HomePage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassItem | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<ClassItem | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [formData, setFormData] = useState<FormData>({
    courseName: "",
    day: "",
    startTime: "",
    endTime: "",
    location: "",
  });
  const [formErrors, setFormErrors] = useState({});

  // Load classes from localStorage on mount
  useEffect(() => {
    setClasses(loadClasses());
  }, []);

  // Save classes to localStorage whenever they change
  useEffect(() => {
    saveClasses(classes);
  }, [classes]);

  const handleSubmit = () => {
    const { isValid, errors } = validateClass(formData);

    if (!isValid) {
      setFormErrors(errors);
      return;
    }

    const newClass: ClassItem = {
      ...formData,
      id: editingClass?.id || Date.now().toString(),
      color: editingClass?.color || COLORS[classes.length % COLORS.length],
    };

    if (editingClass) {
      setClasses(classes.map((c) => (c.id === editingClass.id ? newClass : c)));
    } else {
      setClasses([...classes, newClass]);
    }

    resetForm();
  };

  const resetForm = () => {
    setFormData({
      courseName: "",
      day: "",
      startTime: "",
      endTime: "",
      location: "",
    });
    setFormErrors({});
    setShowForm(false);
    setEditingClass(null);
  };

  const handleEdit = (cls: ClassItem) => {
    setEditingClass(cls);
    setFormData({
      courseName: cls.courseName,
      day: cls.day,
      startTime: cls.startTime,
      endTime: cls.endTime,
      location: cls.location || "",
    });
    setShowForm(true);
    setFormErrors({});
  };

  const handleDelete = (id: string) => {
    setClasses(classes.filter((c) => c.id !== id));
    setDeleteDialog(null);
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all classes?")) {
      setClasses([]);
    }
  };

  const nextClass = getNextClass(classes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Calendar className="text-indigo-600" />
                Class Timetable
              </h1>
              <p className="text-gray-600 mt-1">
                Manage your weekly class schedule
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Plus size={20} />
                Add Class
              </button>
              <button
                onClick={() =>
                  setViewMode(viewMode === "grid" ? "list" : "grid")
                }
                className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <Calendar size={20} />
                {viewMode === "grid" ? "List View" : "Grid View"}
              </button>
              {classes.length > 0 && (
                <>
                  <button
                    onClick={() => exportScheduleToJSON(classes)}
                    className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Download size={20} />
                    Export
                  </button>
                  <button
                    onClick={clearAll}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={20} />
                    Clear All
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Next Class Alert */}
          {nextClass && <NextClassAlert nextClass={nextClass} />}
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <ClassForm
            formData={formData}
            formErrors={formErrors}
            isEditing={!!editingClass}
            onChange={setFormData}
            onSubmit={handleSubmit}
            onCancel={resetForm}
          />
        )}

        {/* Timetable Display */}
        {classes.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <Calendar size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No Classes Yet
            </h3>
            <p className="text-gray-500">
              Click &quot;Add Class&quot; to start building your timetable
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <TimetableGrid
            classes={classes}
            onEdit={handleEdit}
            onDelete={setDeleteDialog}
          />
        ) : (
          <TimetableList
            classes={classes}
            onEdit={handleEdit}
            onDelete={setDeleteDialog}
          />
        )}

        {/* Delete Confirmation Dialog */}
        {deleteDialog && (
          <DeleteDialog
            classItem={deleteDialog}
            onConfirm={() => handleDelete(deleteDialog.id)}
            onCancel={() => setDeleteDialog(null)}
          />
        )}
      </div>
    </div>
  );
}
