export interface QuestionResponse {
  statusCode: number
  success: boolean
  message: string
  data: IQuestion[]
}

export interface IQuestion {
  _id: string
  examId: string
  title: string
  type: string
  options: Option[]
  createdAt: string
  updatedAt: string
}

export interface Option {
  text: string
  isCorrect: boolean
}