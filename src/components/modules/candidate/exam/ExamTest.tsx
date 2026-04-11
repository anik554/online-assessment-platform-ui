"use client"

import { useEffect, useState } from 'react'
import { QuizHeader } from './QuizHeader'
import { MCQQuestion, Question } from './MCQQuestion'
import { TextQuestion } from './TestQuestion'
const sampleQuestions: Question[] = [
  {
    id: 'q1',
    type: 'mcq',
    text: 'Which of the following indicators is used to measure market volatility?',
    options: [
      'Relative Strength Index (RSI)',
      'Moving Average Convergence Divergence (MACD)',
      'Bollinger Bands',
      'Fibonacci Retracement',
    ],
  },
  {
    id: 'q2',
    type: 'text',
    text: 'Explain the concept of support and resistance levels in technical analysis.',
  },
  {
    id: 'q3',
    type: 'mcq',
    text: 'What does a candlestick with a long lower shadow indicate?',
    options: [
      'Strong selling pressure',
      'Potential bullish reversal',
      'Market indecision',
      'Bearish continuation',
    ],
  },
  {
    id: 'q4',
    type: 'text',
    text: 'Describe how moving averages can be used to identify trend direction.',
  },
  {
    id: 'q5',
    type: 'mcq',
    text: 'Which chart pattern is considered a reversal pattern?',
    options: ['Flag', 'Pennant', 'Head and Shoulders', 'Symmetrical Triangle'],
  },
]
export function ExamTest() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeLeft, setTimeLeft] = useState(20 * 60 + 31)
  const [isFinished, setIsFinished] = useState(false)

  useEffect(() => {
    if (timeLeft <= 0 || isFinished) return
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [timeLeft, isFinished])

  const handleNext = () => {
    if (currentIndex < sampleQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      setIsFinished(true)
    }
  }
  const currentQuestion = sampleQuestions[currentIndex]
  if (isFinished) {
    return (
      <div className="w-full max-w-3xl mx-auto mt-12 bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Quiz Completed!
        </h2>
        <p className="text-gray-600 mb-8">
          You have successfully finished all questions.
        </p>
        <button
          onClick={() => {
            setCurrentIndex(0)
            setAnswers({})
            setTimeLeft(20 * 60 + 31)
            setIsFinished(false)
          }}
          className="px-6 py-2.5 bg-[#6C3FEE] text-white rounded-lg font-medium hover:bg-[#5b35c9] transition-colors"
        >
          Restart Quiz
        </button>
      </div>
    )
  }
  return (
    <div className="w-full max-w-3xl mx-auto p-4 md:p-8">
      <QuizHeader
        currentIndex={currentIndex}
        totalQuestions={sampleQuestions.length}
        timeLeft={timeLeft}
      />

      <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
        <h3 className="text-[17px] font-medium text-[#1F2937] mb-6 leading-relaxed">
          Q{currentIndex + 1}. {currentQuestion.text}
        </h3>

        {currentQuestion.type === 'mcq' ? (
          <MCQQuestion
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id] || ''}
            onOptionSelect={(option) =>
              setAnswers({
                ...answers,
                [currentQuestion.id]: option,
              })
            }
          />
        ) : (
          <TextQuestion
            text={answers[currentQuestion.id] || ''}
            onTextChange={(text) =>
              setAnswers({
                ...answers,
                [currentQuestion.id]: text,
              })
            }
          />
        )}

        <div className="flex items-center justify-between mt-8 pt-2">
          <button
            onClick={handleNext}
            className="px-5 py-2.5 border border-gray-200 rounded-lg text-gray-700 font-medium text-sm hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            Skip this Question
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-2.5 bg-[#6C3FEE] text-white rounded-lg font-medium text-sm hover:bg-[#5b35c9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#6C3FEE] focus:ring-offset-2"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  )
}
