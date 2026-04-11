export interface IExam {
  _id?: string
  title: string
  totalCandidates: number
  totalSlots: number
  questionType: string
  startTime: string
  endTime: string
  duration: number
  createdBy: string
  createdAt?: string
  updatedAt?: string
}