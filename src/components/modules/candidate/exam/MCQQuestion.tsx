
export type QuestionType = 'mcq' | 'text'

export interface BaseQuestion {
  id: string
  type: QuestionType
  text: string
}

export interface MCQQuestion extends BaseQuestion {
  type: 'mcq'
  options: string[]
}

export interface TextQuestion extends BaseQuestion {
  type: 'text'
}

export type Question = MCQQuestion | TextQuestion


interface MCQQuestionProps {
  question: MCQQuestion
  selectedOption: string
  onOptionSelect: (option: string) => void
}
export function MCQQuestion({
  question,
  selectedOption,
  onOptionSelect,
}: MCQQuestionProps) {
  return (
    <div className="mb-8">
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <label
            key={index}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${selectedOption === option ? 'border-[#6C3FEE] bg-indigo-50/30' : 'border-gray-200 hover:bg-gray-50'}`}
          >
            <div className="relative flex items-center justify-center w-5 h-5 mr-4">
              <input
                type="radio"
                name={question.id}
                value={option}
                checked={selectedOption === option}
                onChange={() => onOptionSelect(option)}
                className="peer appearance-none w-5 h-5 border border-gray-300 rounded-full checked:border-[#6C3FEE] transition-all"
              />
              {selectedOption === option && (
                <div className="absolute w-2.5 h-2.5 bg-[#6C3FEE] rounded-full pointer-events-none" />
              )}
            </div>
            <span className="text-gray-700 text-[15px]">{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
