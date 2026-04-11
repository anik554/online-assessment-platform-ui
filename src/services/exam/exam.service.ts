import { IExam } from "@/interfaces/exam/exam.interface";
import { fetcher } from "@/lib/auth/api";

export const getExams = async ({
  page,
  limit,
  search,
}: {
  page: number;
  limit: number;
  search: string;
}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search,
  });

  return fetcher(`/exam?${params.toString()}`);
};

export const createExam = (data: IExam) => {
  return fetcher("/exam", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
