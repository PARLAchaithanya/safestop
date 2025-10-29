import React, { useState } from 'react';
import { CameraIcon, CheckCircleIcon } from './icons';
import { Toilet } from './ListView';

const issueTypes = [
  { id: 'cleaning', label: 'Needs Cleaning' },
  { id: 'supplies', label: 'Out of Supplies' },
  { id: 'broken', label: 'Broken Fixture' },
  { id: 'safety', label: 'Safety Concern' },
  { id: 'other', label: 'Other' },
];

interface ReportIssueViewProps {
    onSubmitted: () => void;
    logActivity: (type: string, data: Record<string, any>) => void;
    toilets: Toilet[];
}

const ReportIssueView: React.FC<ReportIssueViewProps> = ({ onSubmitted, logActivity, toilets }) => {
  const [selectedLocation, setSelectedLocation] = useState<string>(toilets.length > 0 ? toilets[0].name : '');
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue || !selectedLocation) return;
    
    logActivity('Feedback Submitted', {
        location: selectedLocation,
        issue: selectedIssue,
        description: description,
    });

    setSubmitted(true);
    setTimeout(() => {
        onSubmitted();
    }, 3000);
  };
  
  if (submitted) {
    return (
        <div className="flex flex-col items-center justify-center text-center h-full text-gray-600 animate-fade-in">
            <CheckCircleIcon className="w-24 h-24 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Feedback Submitted!</h3>
            <p className="text-md mt-1">Thank you for helping us keep SafeStop safe and clean.</p>
        </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Submit Feedback</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
           <div className="relative">
            <select
                id="location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-gray-100/80 rounded-xl py-3 px-4 text-gray-700 border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-10"
            >
                {toilets.length > 0 ? (
                    toilets.map(toilet => (
                        <option key={toilet.id} value={toilet.name}>
                            {toilet.name}
                        </option>
                    ))
                ) : (
                    <option disabled>No locations available</option>
                )}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
            </div>
          </div>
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
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
          disabled={!selectedIssue || !selectedLocation}
        >
          Submit Feedback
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
