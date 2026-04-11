"use client";

import React, { useState } from "react";
import { ChevronDown, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCreateExam } from "@/hooks/exam/useExams";
import { ExamPreview } from "./ExamPreview";
import { IExam } from "@/interfaces/exam/exam.interface";

export function ManageTest() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    candidates: "",
    slots: "",
    questionSet: "",
    questionType: "",
    startTime: "",
    endTime: "",
    duration: "",
  });
  const [previewMode, setPreviewMode] = useState(false);
  const [createdExam, setCreatedExam] = useState<IExam | null>(null);

  const { mutate: createExam, isPending, error } = useCreateExam();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toISOWithTimezone = (dateTimeStr: string): string => {
    if (!dateTimeStr) return "";
    const date = new Date(dateTimeStr);
    if (isNaN(date.getTime())) return "";
    const offset = date.getTimezoneOffset();
    const offsetHours = Math.abs(Math.floor(offset / 60));
    const offsetMinutes = Math.abs(offset % 60);
    const sign = offset > 0 ? "-" : "+";
    const timezone = `${sign}${String(offsetHours).padStart(2, "0")}:${String(offsetMinutes).padStart(2, "0")}`;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${timezone}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title) {
      alert("Test title is required");
      return;
    }
    if (!formData.candidates || isNaN(Number(formData.candidates))) {
      alert("Total candidates must be a valid number");
      return;
    }
    if (!formData.slots || isNaN(Number(formData.slots))) {
      alert("Total slots must be a valid number");
      return;
    }
    if (!formData.questionType) {
      alert("Question type is required");
      return;
    }
    if (!formData.startTime) {
      alert("Start time is required");
      return;
    }
    if (!formData.endTime) {
      alert("End time is required");
      return;
    }
    if (!formData.duration || isNaN(Number(formData.duration))) {
      alert("Duration must be a valid number (in minutes)");
      return;
    }

    const payload: IExam = {
      title: formData.title,
      totalCandidates: Number(formData.candidates),
      totalSlots: Number(formData.slots),
      questionType: formData.questionType.toUpperCase(),
      startTime: toISOWithTimezone(formData.startTime),
      endTime: toISOWithTimezone(formData.endTime),
      duration: Number(formData.duration),
    } as IExam;

    if (!payload.startTime || !payload.endTime) {
      alert("Invalid start or end time format. Please use YYYY-MM-DDTHH:mm");
      return;
    }

    createExam(payload, {
      onSuccess: (data) => {
        setCreatedExam(data?.data || data);
        setPreviewMode(true);
      },
      onError: (err) => {
        console.error("Creation failed", err);
      },
    });
  };

  const handleEdit = () => {
    setPreviewMode(false);
  };

  const handleContinueToQuestions = () => {
    if (createdExam?._id) {
      router.push(`/employer/manage-test/${createdExam._id}/questions`);
    } else {
      router.push("/employer/dashboard");
    }
  };

  if (previewMode && createdExam) {
    return (
      <div className="min-h-screen bg-[#f8f9fc] p-6 md:p-10 flex justify-center">
        <div className="w-full max-w-250 space-y-6">
          {/* Header Card (same as before) */}
          <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-xl font-bold text-slate-800 mb-5">
                Manage Online Test
              </h1>
              <div className="flex items-center space-x-4 text-sm font-medium">
                <div className="flex items-center space-x-2 text-[#6c3ce9]">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#6c3ce9] text-white text-xs">
                    1
                  </span>
                  <span>Basic Info</span>
                </div>
                <div className="w-16 h-px bg-slate-300"></div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-white text-xs">
                    2
                  </span>
                  <span>Questions</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors self-start md:self-auto"
            >
              Back to Dashboard
            </button>
          </div>
          <ExamPreview
            examData={createdExam}
            onEdit={handleEdit}
            onContinue={handleContinueToQuestions}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc] p-6 md:p-10 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-250 space-y-6">
        {/* Header Card */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-xl font-bold text-slate-800 mb-5">
              Manage Online Test
            </h1>
            <div className="flex items-center space-x-4 text-sm font-medium">
              <div className="flex items-center space-x-2 text-[#6c3ce9]">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#6c3ce9] text-white text-xs">
                  1
                </span>
                <span>Basic Info</span>
              </div>
              <div className="w-16 h-px bg-slate-300"></div>
              <div className="flex items-center space-x-2 text-slate-400">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-white text-xs">
                  2
                </span>
                <span>Questions</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors self-start md:self-auto"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 md:p-8">
          <h2 className="text-lg font-bold text-slate-800 mb-6">
            Basic Information
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Online Test Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter online test title"
                className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] placeholder-slate-400 transition-all"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Total Candidates <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="candidates"
                  value={formData.candidates}
                  onChange={handleChange}
                  placeholder="Enter total candidates"
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] placeholder-slate-400 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Total Slots <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="slots"
                    value={formData.slots}
                    onChange={handleChange}
                    className={`w-full border border-slate-200 rounded-lg p-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] transition-all bg-white ${formData.slots ? "text-slate-800" : "text-slate-400"}`}
                    required
                  >
                    <option value="" disabled>
                      Select total slots
                    </option>
                    <option value="1">1 Slot</option>
                    <option value="2">2 Slots</option>
                    <option value="3">3 Slots</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Total Question Set <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="questionSet"
                    value={formData.questionSet}
                    onChange={handleChange}
                    className={`w-full border border-slate-200 rounded-lg p-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] transition-all bg-white ${formData.questionSet ? "text-slate-800" : "text-slate-400"}`}
                  >
                    <option value="" disabled>
                      Select total question set
                    </option>
                    <option value="1">Set A</option>
                    <option value="2">Set B</option>
                    <option value="3">Set C</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Question Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="questionType"
                    value={formData.questionType}
                    onChange={handleChange}
                    className={`w-full border border-slate-200 rounded-lg p-3 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] transition-all bg-white ${formData.questionType ? "text-slate-800" : "text-slate-400"}`}
                    required
                  >
                    <option value="" disabled>
                      Select question type
                    </option>
                    <option value="mcq">MCQ</option>
                    <option value="text">TEXT</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Start Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    name="startTime"
                    value={formData.startTime}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-lg p-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] placeholder-slate-400 transition-all"
                    required
                  />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  End Time <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="datetime-local"
                    name="endTime"
                    value={formData.endTime}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-lg p-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] placeholder-slate-400 transition-all"
                    required
                  />
                  <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Duration (minutes) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="Duration in minutes"
                  className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#6c3ce9]/20 focus:border-[#6c3ce9] placeholder-slate-400 transition-all"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            className="w-full sm:w-auto px-8 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            onClick={() => router.back()}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="w-full sm:w-auto px-8 py-2.5 bg-[#6c3ce9] hover:bg-[#5b32c6] text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isPending ? "Saving..." : "Save & Continue"}
          </button>
        </div>

        {error && (
          <div className="text-red-600 text-sm text-center">
            Error: {error.message}
          </div>
        )}
      </form>
    </div>
  );
}
