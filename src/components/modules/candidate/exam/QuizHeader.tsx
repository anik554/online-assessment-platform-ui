import React from 'react'
interface QuizHeaderProps {
  currentIndex: number
  totalQuestions: number
  timeLeft: number
}
export function QuizHeader({
  currentIndex,
  totalQuestions,
  timeLeft,
}: QuizHeaderProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center shadow-sm mb-6">
      <h2 className="text-lg font-medium text-gray-800">
        Question ({currentIndex + 1}/{totalQuestions})
      </h2>
      <div className="bg-[#F3F4F6] text-gray-800 px-6 py-2.5 rounded-lg font-semibold text-sm">
        {formatTime(timeLeft)} left
      </div>
    </div>
  )
}
