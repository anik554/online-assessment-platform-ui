import { Check } from "lucide-react";
export function Header() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <h1 className="text-xl font-bold text-slate-800 mb-6">
        Manage Online Test
      </h1>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-full bg-[#6C3AED] flex items-center justify-center">
              <Check className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
            <span className="text-sm font-medium text-slate-600">
              Basic Info
            </span>
          </div>

          <div className="w-16 h-px bg-gray-300"></div>

          <div className="flex items-center space-x-2">
            <div className="w-5 h-5 rounded-full bg-[#6C3AED] flex items-center justify-center">
              <Check className="w-3 h-3 text-white" strokeWidth={3} />
            </div>
            <span className="text-sm font-medium text-slate-600">
              Questions Sets
            </span>
          </div>
        </div>

        <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-gray-50 transition-colors">
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
