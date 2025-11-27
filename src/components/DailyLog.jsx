import React from 'react';



const DailyLog = ({ dailyLog, resetLog }) => (
    <div className="mt-8 p-4 bg-gray-900 rounded-xl">
        <h3 className="text-xl font-bold text-indigo-300 flex items-center mb-4 border-b border-gray-700 pb-2">
            {/* Inlined List Icon */}
            <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="12" x2="18" y2="12"></line>
                <line x1="12" y1="6" x2="18" y2="6"></line>
                <line x1="12" y1="18" x2="18" y2="18"></line>
                <path d="M4 12h.01"></path>
                <path d="M4 18h.01"></path>
                <path d="M4 6h.01"></path>
            </svg>
            TODAY'S WORKOUT LOG
        </h3>
        
        {Object.keys(dailyLog).length === 0 ? (
            <p className="text-gray-400 italic">No exercises logged yet.</p>
        ) : (
            <ul className="space-y-3">
            {Object.entries(dailyLog).map(([group, exercises]) => (
                <li key={group} className="bg-gray-700 p-3 rounded-lg shadow-md">
                <span className="font-bold text-indigo-400 uppercase text-sm">{group}:</span>
                <ul className="list-disc list-inside ml-2 mt-1 space-y-1">
                    {exercises.map((ex, index) => (
                    <li key={index} className="text-gray-200 text-sm">
                        {ex}
                    </li>
                    ))}
                </ul>
                </li>
            ))}
            </ul>
        )}

        {Object.keys(dailyLog).length > 0 && (
            <button
                onClick={resetLog}
                className="mt-6 w-full p-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-500 transition-colors"
            >
                Reset Daily Log
            </button>
        )}
    </div>
);
export default DailyLog;