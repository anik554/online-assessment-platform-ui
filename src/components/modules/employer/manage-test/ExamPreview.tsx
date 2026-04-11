/* eslint-disable @typescript-eslint/no-explicit-any */
import { Calendar, Clock, FileText, Layers, Users } from "lucide-react";

export const ExamPreview = ({ examData, onEdit, onContinue }: any) => {
  const formatDateTime = (isoString: string) => {
    if (!isoString) return "N/A";
    const date = new Date(isoString);
    return date.toLocaleString();
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">Exam Preview</h2>
        <div className="flex gap-3">
          <button
            onClick={onEdit}
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Edit
          </button>
          <button
            onClick={onContinue}
            className="px-4 py-2 bg-[#6c3ce9] text-white rounded-lg text-sm font-medium hover:bg-[#5b32c6]"
          >
            Continue to Questions
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-b pb-3">
          <h3 className="font-semibold text-slate-800 mb-1">Title</h3>
          <p className="text-slate-600">{examData.title}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <Users size={16} /> Total Candidates
            </h3>
            <p className="text-slate-600">{examData.totalCandidates}</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <Layers size={16} /> Total Slots
            </h3>
            <p className="text-slate-600">{examData.totalSlots}</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <FileText size={16} /> Question Type
            </h3>
            <p className="text-slate-600">{examData.questionType}</p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <Clock size={16} /> Duration (minutes)
            </h3>
            <p className="text-slate-600">{examData.duration}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <Calendar size={16} /> Start Time
            </h3>
            <p className="text-slate-600">
              {formatDateTime(examData.startTime)}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 mb-1 flex items-center gap-2">
              <Calendar size={16} /> End Time
            </h3>
            <p className="text-slate-600">{formatDateTime(examData.endTime)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
