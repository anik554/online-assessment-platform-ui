// app/employer/manage-test/[id]/questions/page.tsx
"use client";

import { AddQuestionModal } from "@/components/modules/employer/manage-test/AddQuestionModal";
import { Header } from "@/components/modules/employer/manage-test/Header";
import { QuestionsList } from "@/components/modules/employer/manage-test/QuestionsList";
import { useQuestionByExamId } from "@/hooks/question/useQuestionByExamId";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function QuestionsBuilderPage() {
  const { id } = useParams();
  const examId = id as string;
  const { data, isLoading, error, refetch } = useQuestionByExamId({ examId });
  const questions = data?.data || [];
  const [showModal, setShowModal] = useState(false);

  const handleQuestionCreated = () => {
    refetch(); // Refresh the list
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] py-10 px-4 font-sans flex justify-center items-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#6C3AED] border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] py-10 px-4 font-sans">
        <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 text-center text-red-600">
          Failed to load questions. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f9fa] py-10 px-4 font-sans">
      <div className="max-w-4xl mx-auto">
        <Header />

        {questions.length > 0 && <QuestionsList questions={questions} />}

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <button
            onClick={() => setShowModal(true)}
            className="w-full bg-[#6C3AED] hover:bg-[#5b2fd6] text-white rounded-lg py-3.5 px-6 font-medium transition-colors"
          >
            Add Question
          </button>
        </div>
      </div>

      {showModal && (
        <AddQuestionModal
          examId={examId}
          onClose={() => setShowModal(false)}
          onSuccess={handleQuestionCreated}
        />
      )}
    </div>
  );
}