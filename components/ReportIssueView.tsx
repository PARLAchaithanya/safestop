import React, { useState } from 'react';
import { CameraIcon, CheckCircleIcon } from './icons';

const issueTypes = [
  { id: 'cleaning', label: 'Needs Cleaning' },
  { id: 'supplies', label: 'Out of Supplies' },
  { id: 'broken', label: 'Broken Fixture' },
  { id: 'safety', label: 'Safety Concern' },
  { id: 'other', label: 'Other' },
];

interface ReportIssueViewProps {
    onSubmitted: () => void;
}

const ReportIssueView: React.FC<ReportIssueViewProps> = ({ onSubmitted }) => {
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue) return;
    setSubmitted(true);
    setTimeout(() => {
        onSubmitted();
    }, 3000);
  };
  
  if (submitted) {
    return (
        <div className="flex flex-col items-center justify-center text-center h-full text-gray-600 animate-fade-in">
            <CheckCircleIcon className="w-24 h-24 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Report Submitted!</h3>
            <p className="text-md mt-1">Thank you for helping us keep SafeStop safe and clean.</p>
        </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Report an Issue</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            id="location"
            defaultValue="Starbucks - 123 Coffee Ave"
            readOnly
            className="w-full bg-gray-100/80 rounded-xl py-3 px-4 text-gray-500 cursor-not-allowed border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Type of Issue</span>
            <div className="grid grid-cols-3 gap-3">
                {issueTypes.map(issue => (
                    <button
                        key={issue.id}
                        type="button"
                        onClick={() => setSelectedIssue(issue.id)}
                        className={`py-3 px-2 text-center text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${selectedIssue === issue.id ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100/80 text-gray-700 hover:bg-gray-200'}`}
                    >
                        {issue.label}
                    </button>
                ))}
            </div>
        </div>

        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
            <textarea
                id="description"
                rows={4}
                placeholder="Provide more details..."
                className="w-full bg-gray-100/80 rounded-xl py-3 px-4 text-gray-700 placeholder-gray-500 border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
        </div>
        
        <div>
            <span className="block text-sm font-medium text-gray-700 mb-1">Add Photo (Optional)</span>
            <button
                type="button"
                className="w-full flex flex-col items-center justify-center gap-2 py-6 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:bg-gray-100/80 hover:border-blue-400 hover:text-blue-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <CameraIcon className="w-8 h-8"/>
                <span className="text-sm font-medium">Tap to upload a photo</span>
            </button>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={!selectedIssue}
        >
          Submit Report
        </button>
      </form>
       {/* Add custom animations */}
       <style>
            {`
            @keyframes fade-in {
                0% {
                    opacity: 0;
                    transform: translateY(10px);
                }
                100% {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            .animate-fade-in {
                animation: fade-in 0.3s ease-out forwards;
            }
            `}
        </style>
    </div>
  );
};

export default ReportIssueView;