import React from 'react';
import { DocumentTextIcon } from './icons';

export interface Activity {
    timestamp: string;
    type: string;
    data: Record<string, any>;
}

interface ActivityLogViewProps {
    activities: Activity[];
    onClear: () => void;
}

const ActivityLogView: React.FC<ActivityLogViewProps> = ({ activities, onClear }) => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Activity Log</h2>
                <button 
                    onClick={onClear}
                    className="text-sm font-semibold text-red-500 hover:text-red-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                    disabled={activities.length === 0}
                >
                    Clear Log
                </button>
            </div>
            {activities.length > 0 ? (
                <div className="flex-grow space-y-3 overflow-y-auto no-scrollbar bg-gray-100 p-3 rounded-lg">
                    {[...activities].reverse().map((activity, index) => (
                        <div key={index} className="p-3 rounded-lg bg-white shadow-sm text-xs">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-gray-800 bg-blue-100 text-blue-800 px-2 py-0.5 rounded">{activity.type}</span>
                                <span className="text-gray-500">{new Date(activity.timestamp).toLocaleString()}</span>
                            </div>
                            <pre className="whitespace-pre-wrap break-all bg-gray-50 p-2 rounded">
                                {JSON.stringify(activity.data, null, 2)}
                            </pre>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col flex-grow items-center justify-center text-center text-gray-500">
                    <DocumentTextIcon className="w-20 h-20 mb-4 text-gray-300" />
                    <h3 className="text-lg font-bold text-gray-700">No Activity Recorded</h3>
                    <p className="text-sm">User actions will be logged here.</p>
                </div>
            )}
        </div>
    );
};

export default ActivityLogView;
