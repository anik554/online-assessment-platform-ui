import { createMcqQuestion, createTextQuestion, questionByExamId } from "@/services/question/question.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useQuestionByExamId = ({ examId }: { examId: string }) => {
  return useQuery({
    queryKey: ["question"],
    queryFn: () => questionByExamId(examId),
  });
};

export const useCreateMcqQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMcqQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['question'] })
    },
    onError: (error) => alert(`Error: ${error.message}`),
  });
};

export const useCreateTextQuestion = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTextQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['question'] });
    },
    onError: (error) => alert(`Error: ${error.message}`),
  });
};