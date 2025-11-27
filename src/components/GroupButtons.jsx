import React from 'react';

const GroupButtons = ({ muscleGroups, selectedGroup, setSelectedGroup, setCurrentExercise }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
      {muscleGroups.map((group) => (
        <button
          key={group}
          onClick={() => {
            setSelectedGroup(group);
            setCurrentExercise(null); // Clear displayed exercise when group changes
          }}
          className={`
            p-3 rounded-lg text-sm font-semibold transition-all duration-200 shadow-lg
            ${selectedGroup === group
              ? 'bg-indigo-600 text-white ring-4 ring-indigo-400/50 scale-105'
              : 'bg-gray-700 text-gray-200 hover:bg-indigo-500 hover:text-white'
            }
          `}
        >
          {group}
        </button>
      ))}
    </div>
);
export default GroupButtons;