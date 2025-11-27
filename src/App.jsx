import { useState } from 'react'
import { useMemo, useCallback } from 'react';
import GroupButtons from './components/GroupButtons.jsx';
import CurrentExerciseCard from './components/CurrentExerciseCard.jsx';
import DailyLog from './components/DailyLog.jsx';
import { EXERCISES } from './data/exercises.js';
import './App.css'
const App = () => {
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [dailyLog, setDailyLog] = useState({}); // { group: [exercise1, exercise2, ...], ... }

  const muscleGroups = useMemo(() => Object.keys(EXERCISES), []);

  /**
   * Generates a random exercise for the selected group that hasn't been logged today.
   */
  const generateExercise = useCallback(() => {
    if (!selectedGroup) return;

    const availableExercises = EXERCISES[selectedGroup];
    const completed = dailyLog[selectedGroup] || [];

    // Filter out exercises already completed today for this group
    const freshExercises = availableExercises.filter(
      (ex) => !completed.includes(ex)
    );

    if (freshExercises.length === 0) {
      setCurrentExercise("💪 All exercises for this group are complete!");
      return;
    }

    // Pick a random fresh exercise
    const randomIndex = Math.floor(Math.random() * freshExercises.length);
    const newExercise = freshExercises[randomIndex];

    setCurrentExercise(newExercise);

    // Log the exercise
    setDailyLog(prevLog => ({
      ...prevLog,
      [selectedGroup]: [...(prevLog[selectedGroup] || []), newExercise],
    }));

  }, [selectedGroup, dailyLog]);

  /**
   * Clears the daily log, resetting the workout.
   */
  const resetLog = useCallback(() => {
      setDailyLog({});
      setCurrentExercise(null);
      setSelectedGroup(null);
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 flex justify-center items-start">
      <div className="w-full max-w-lg">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-black text-indigo-400 tracking-tight">
            <span className="text-green-400">// </span>
            DAILY WORKOUT //
          </h1>
          <p className="text-gray-400 mt-1">Randomized exercise plan for optimized muscle confusion.</p>
        </header>

        <GroupButtons 
            muscleGroups={muscleGroups}
            selectedGroup={selectedGroup}
            setSelectedGroup={setSelectedGroup}
            setCurrentExercise={setCurrentExercise}
        />
        
        <CurrentExerciseCard
            selectedGroup={selectedGroup}
            currentExercise={currentExercise}
            generateExercise={generateExercise}
        />
        
        <DailyLog
            dailyLog={dailyLog}
            resetLog={resetLog}
        />

      </div>
    </div>
  );
};

export default App;