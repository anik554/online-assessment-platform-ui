/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useCreateMcqQuestion, useCreateTextQuestion } from "@/hooks/question/useQuestionByExamId";

interface AddQuestionModalProps {
  examId: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function AddQuestionModal({ examId, onClose, onSuccess }: AddQuestionModalProps) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"RADIO" | "CHECKBOX" | "TEXT">("RADIO");
  const [options, setOptions] = useState([{ text: "", isCorrect: false }]);
  
  const { mutate: createMcq, isPending: isMcqPending } = useCreateMcqQuestion();
  const { mutate: createText, isPending: isTextPending } = useCreateTextQuestion();
  
  const isLoading = isMcqPending || isTextPending;

  const handleOptionChange = (index: number, field: "text" | "isCorrect", value: string | boolean) => {
    const newOptions = [...options];
    if (field === "text") {
      newOptions[index].text = value as string;
    } else {
      newOptions[index].isCorrect = value as boolean;
    }
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, { text: "", isCorrect: false }]);
  };

  const removeOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert("Question title is required");

    if (type === "TEXT") {
      createText(
        { examId, title, type: "TEXT", options: [] } as any,
        {
          onSuccess: () => {
            onSuccess();
            onClose();
          },
        }
      );
    } else {
      if (options.some(opt => !opt.text.trim())) {
        return alert("All options must have text");
      }
      if (!options.some(opt => opt.isCorrect)) {
        return alert("At least one option must be marked as correct");
      }
      createMcq(
        { examId, title, type, options } as any,
        {
          onSuccess: () => {
            onSuccess();
            onClose();
          },
        }
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">Add New Question</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Question Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-[#6C3AED]"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Question Type *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full border rounded-lg p-2"
            >
              <option value="RADIO">MCQ (Single Correct)</option>
              <option value="CHECKBOX">Checkbox (Multiple Correct)</option>
              <option value="TEXT">Text Answer</option>
            </select>
          </div>

          {type !== "TEXT" && (
            <div>
              <label className="block text-sm font-medium mb-2">Options</label>
              {options.map((opt, idx) => (
                <div key={idx} className="flex gap-2 mb-2 items-center">
                  <input
                    type="text"
                    placeholder={`Option ${idx + 1}`}
                    value={opt.text}
                    onChange={(e) => handleOptionChange(idx, "text", e.target.value)}
                    className="flex-1 border rounded-lg p-2"
                  />
                  <label className="flex items-center gap-1 text-sm">
                    <input
                      type={type === "RADIO" ? "radio" : "checkbox"}
                      name="correct"
                      checked={opt.isCorrect}
                      onChange={(e) => handleOptionChange(idx, "isCorrect", e.target.checked)}
                    />
                    Correct
                  </label>
                  {options.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeOption(idx)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addOption}
                className="text-sm text-[#6C3AED] hover:underline mt-2"
              >
                + Add Option
              </button>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-[#6C3AED] text-white rounded-lg hover:bg-[#5b2fd6] disabled:opacity-50"
            >
              {isLoading ? "Creating..." : "Create Question"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}