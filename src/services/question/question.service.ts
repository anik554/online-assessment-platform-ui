import { IQuestion } from "@/interfaces/question/question.interface";
import { fetcher } from "@/lib/auth/api";

export const questionByExamId = (examId: string) => {
  return fetcher(`/questions/exam/${examId}`, {
    method: "GET",
  });
};

export const createMcqQuestion = (data: IQuestion) => {
  return fetcher("/questions", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const createTextQuestion = (data: IQuestion) => {
  return fetcher("/questions", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
