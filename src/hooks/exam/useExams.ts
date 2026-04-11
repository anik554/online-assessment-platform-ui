import { createExam, getExams } from "@/services/exam/exam.service";
import { useQueryClient, useMutation, useQuery } from "@tanstack/react-query";

export const useExams = ({
  page,
  limit,
  search,
}: {
  page: number;
  limit: number;
  search: string;
}) => {
  return useQuery({
    queryKey: ["exams", page, limit, search],
    queryFn: () => getExams({ page, limit, search }),
  });
};

export const useCreateExam = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExam,
     onSuccess: (data) => {
    console.log('Profile updated!', data);
    queryClient.invalidateQueries({ queryKey: ['exams'] });
  },
  onError: (error) => {
    alert(`Error: ${error.message}`);
  },
  });
};
