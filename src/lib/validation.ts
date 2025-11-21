import { FormData, ValidationErrors } from "./types";

export const validateClass = (
  data: FormData
): { isValid: boolean; errors: ValidationErrors } => {
  const errors: ValidationErrors = {};

  if (!data.courseName || data.courseName.trim().length < 2) {
    errors.courseName = "Course name must be at least 2 characters";
  }

  if (!data.day) {
    errors.day = "Please select a day";
  }

  if (!data.startTime) {
    errors.startTime = "Start time is required";
  }

  if (!data.endTime) {
    errors.endTime = "End time is required";
  }

  if (data.startTime && data.endTime && data.startTime >= data.endTime) {
    errors.endTime = "End time must be after start time";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
