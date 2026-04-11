import React from 'react'
import {
  Undo2,
  Redo2,
  ChevronDown,
  AlignLeft,
  Bold,
  Italic,
  Underline,
} from 'lucide-react'


interface TextQuestionProps {
  text: string
  onTextChange: (text: string) => void
}
export function TextQuestion({
  text,
  onTextChange,
}: TextQuestionProps) {
  return (
    <div className="mb-8">
      <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:border-gray-300 focus-within:ring-1 focus-within:ring-gray-200 transition-all">
        {/* Toolbar */}
        <div className="flex items-center gap-4 p-3 bg-[#FAFAFA] border-b border-gray-200 text-gray-600">
          <div className="flex items-center gap-3">
            <button className="hover:text-gray-900 transition-colors">
              <Undo2 size={16} strokeWidth={2.5} />
            </button>
            <button className="hover:text-gray-900 transition-colors">
              <Redo2 size={16} strokeWidth={2.5} />
            </button>
          </div>

          <div className="w-px h-4 bg-gray-300"></div>

          <button className="flex items-center gap-1 text-sm font-medium hover:text-gray-900 transition-colors">
            Normal text <ChevronDown size={14} strokeWidth={2.5} />
          </button>

          <div className="w-px h-4 bg-gray-300"></div>

          <button className="flex items-center gap-1 hover:text-gray-900 transition-colors">
            <AlignLeft size={16} strokeWidth={2.5} />{' '}
            <ChevronDown size={14} strokeWidth={2.5} />
          </button>

          <div className="w-px h-4 bg-gray-300"></div>

          <div className="flex items-center gap-3">
            <button className="font-bold hover:text-gray-900 transition-colors">
              <Bold size={16} strokeWidth={2.5} />
            </button>
            <button className="italic hover:text-gray-900 transition-colors">
              <Italic size={16} strokeWidth={2.5} />
            </button>
            <button className="underline hover:text-gray-900 transition-colors">
              <Underline size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Type questions here.."
          className="w-full p-5 min-h-55 resize-none focus:outline-none text-gray-700 placeholder-gray-400 text-[15px]"
        />
      </div>
    </div>
  )
}
