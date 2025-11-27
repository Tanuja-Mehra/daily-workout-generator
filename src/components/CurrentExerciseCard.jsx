import React from 'react';
const CurrentExerciseCard = ({ selectedGroup, currentExercise, generateExercise }) => {
    const isComplete = currentExercise === "💪 All exercises for this group are complete!";
    const isDisabled = !selectedGroup || isComplete;

    return (
        <div className="mb-8 p-6 bg-gray-800 rounded-xl shadow-2xl border-t-4 border-indigo-500">
            <p className="text-sm uppercase tracking-wider text-indigo-400 font-bold mb-2">
                {selectedGroup ? `Current Focus: ${selectedGroup}` : "Select a Muscle Group"}
            </p>
            <div className="min-h-[6rem] flex flex-col justify-center">
                {currentExercise ? (
                    <h2 className={`text-3xl sm:text-4xl font-extrabold ${isComplete ? 'text-yellow-400' : 'text-green-400'}`}>
                        {currentExercise}
                    </h2>
                ) : (
                    <p className="text-xl text-gray-400 italic">
                        {selectedGroup ? "Ready to generate your next lift?" : "Choose a section above to begin."}
                    </p>
                )}
            </div>
            <button
                onClick={generateExercise}
                disabled={isDisabled}
                className="mt-4 w-full p-3 flex items-center justify-center space-x-2 rounded-lg font-bold transition-all duration-200
                        bg-green-500 text-gray-900 hover:bg-green-400 disabled:opacity-50 disabled:cursor-not-allowed
                        shadow-xl hover:shadow-green-500/50"
            >
                {/* Inlined Lightning Icon */}
                <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20l7-10h-6l3-10h-7l-3 10h6z"/>
                </svg>
                <span>{isComplete ? 'GROUP COMPLETE' : 'GENERATE WORKOUT'}</span>
            </button>
        </div>
    );
};

export default CurrentExerciseCard;