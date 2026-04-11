"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  Clock,
  FileText,
  XCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useExams } from "@/hooks/exam/useExams";
import { questionByExamId } from "@/services/question/question.service";
import { useQueries } from "@tanstack/react-query";
import { IExam } from "@/interfaces/exam/exam.interface";
import { QuestionResponse } from "@/interfaces/question/question.interface";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function OnlineTestEmployer() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const {
    data: examsResponse,
    isLoading,
    isError,
    error,
  } = useExams({
    page: currentPage,
    limit: itemsPerPage,
    search: searchTerm,
  });

  const tests = useMemo(() => examsResponse?.data || [], [examsResponse?.data]);
  const totalItems = examsResponse?.meta?.totalItems || 0;
  const totalPages = examsResponse?.meta?.totalPages || 1;

  const questionQueries = useQueries({
    queries: tests.map((test: IExam) => ({
      queryKey: ["questions", "exam", test._id],
      queryFn: () => questionByExamId(test?._id as string),
      enabled: !!test._id && isMounted,
    })),
  });

  const questionCountMap = useMemo(() => {
    const map = new Map();
    tests.forEach((test: IExam, index: number) => {
      const count =
        (questionQueries[index]?.data as QuestionResponse)?.data?.length ?? 0;
      map.set(test._id, count);
    });
    return map;
  }, [tests, questionQueries]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleManageTest = () => {
    router.push("/employer/manage-test");
  };

  const getPaginationButtons = () => {
    const buttons = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    if (startPage > 1) {
      buttons.push(1);
      if (startPage > 2) buttons.push("ellipsis");
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(i);
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) buttons.push("ellipsis");
      buttons.push(totalPages);
    }

    return buttons;
  };

  if (isLoading) {
    return (
      <div className="w-full bg-[#f8f9fc] font-sans min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
          <p className="mt-2 text-gray-600">Loading tests...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full bg-[#f8f9fc] font-sans min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-sm">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Failed to load tests
          </h2>
          <p className="text-gray-600 mb-4">
            {error instanceof Error ? error.message : "Please try again later"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#f8f9fc] font-sans min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <h1 className="text-2xl font-bold text-slate-800 whitespace-nowrap">
            Online Tests
          </h1>
          <div className="relative w-full sm:w-80 md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by exam title..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            />
          </div>
          <Button
            size="lg"
            className="whitespace-nowrap text-white bg-blue-700"
            onClick={handleManageTest}
          >
            Create Online Test
          </Button>
        </div>

        {tests.length > 0 ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {tests.map((test: IExam) => {
                const questionCount = isMounted
                  ? (questionCountMap.get(test._id) ?? 0)
                  : 0;

                return (
                  <div
                    key={test._id}
                    className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-slate-800 mb-5 line-clamp-1">
                      {test.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-500 mb-6">
                      <div className="flex items-center gap-1.5">
                        <Clock size={16} className="text-gray-400" />
                        <span>
                          Candidates:{" "}
                          <span className="font-medium text-gray-700">
                            {test.totalCandidates
                              ? `${test.totalCandidates}`
                              : "N/A"}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <FileText size={16} className="text-gray-400" />
                        <span>
                          Questions Set:{" "}
                          <span className="font-medium text-gray-700">
                            {questionCount === 0 ? "Not Set" : questionCount}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <XCircle size={16} className="text-gray-400" />
                        <span>
                          Exam Slot:{" "}
                          <span className="font-medium text-gray-700">
                            {test.totalSlots ?? "Not Set"}
                          </span>
                        </span>
                      </div>
                    </div>

                    <button className="px-4 py-2 rounded-xl border border-indigo-400 text-indigo-600 font-medium text-sm hover:bg-indigo-50 transition-colors">
                      View Candidates
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl border border-gray-100 p-4 mt-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Show</span>
                  <select
                    value={itemsPerPage}
                    onChange={handleItemsPerPageChange}
                    className="border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {[4, 8, 12, 16].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <span>entries</span>
                </div>

                <div className="text-sm text-gray-600 order-1 sm:order-0">
                  Showing{" "}
                  <span className="font-medium text-gray-800">
                    {(currentPage - 1) * itemsPerPage + 1}
                  </span>{" "}
                  to{" "}
                  <span className="font-medium text-gray-800">
                    {Math.min(currentPage * itemsPerPage, totalItems)}
                  </span>{" "}
                  of{" "}
                  <span className="font-medium text-gray-800">
                    {totalItems}
                  </span>{" "}
                  tests
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {getPaginationButtons().map((btn, idx) =>
                    btn === "ellipsis" ? (
                      <span
                        key={`ellipsis-${idx}`}
                        className="px-3 py-1 text-gray-400"
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        key={btn}
                        onClick={() => handlePageChange(btn as number)}
                        className={`min-w-9 h-9 px-3 rounded-lg text-sm font-medium transition ${
                          currentPage === btn
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {btn}
                      </button>
                    ),
                  )}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    aria-label="Next page"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              No tests found matching{" "}
              <span className="font-medium text-gray-700">`${searchTerm}`</span>
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 text-indigo-600 hover:text-indigo-700 text-sm font-medium"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
