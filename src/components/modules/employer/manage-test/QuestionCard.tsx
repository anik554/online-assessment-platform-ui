
import { CheckCircle2 } from 'lucide-react'

interface Option {
  id: string
  text: string
  isCorrect?: boolean
}
interface QuestionCardProps {
  number: number
  type: string
  points: number
  question: string
  options?: Option[]
  textAnswer?: string
}
export function QuestionCard({
  number,
  type,
  points,
  question,
  options,
  textAnswer,
}: QuestionCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800">Question {number}</h3>
        <div className="flex space-x-2">
          <span className="px-3 py-1 border border-gray-200 rounded-full text-xs font-medium text-slate-500">
            {type}
          </span>
          <span className="px-3 py-1 border border-gray-200 rounded-full text-xs font-medium text-slate-500">
            {points} pt
          </span>
        </div>
      </div>

      <p className="font-bold text-slate-800 mb-4">{question}</p>

      {options && (
        <div className="space-y-2">
          {options.map((option) => (
            <div
              key={option.id}
              className={`flex justify-between items-center p-4 rounded-lg text-sm ${option.isCorrect ? 'bg-slate-100' : 'bg-transparent'}`}
            >
              <span className="text-slate-600">{option.text}</span>
              {option.isCorrect && (
                <CheckCircle2
                  className="w-5 h-5 text-[#22C55E]"
                  fill="#22C55E"
                  stroke="white"
                />
              )}
            </div>
          ))}
        </div>
      )}

      {textAnswer && (
        <p className="text-sm text-slate-600 leading-relaxed">{textAnswer}</p>
      )}

      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
        <button className="text-sm font-medium text-[#6C3AED] hover:text-[#5b2fd6] transition-colors">
          Edit
        </button>
        <button className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors">
          Remove From Exam
        </button>
      </div>
    </div>
  )
}
