import { useState } from 'react';
import InputForm from './components/InputForm';
import ActivityList from './components/ActivityList';
import TotalDistance from './components/TotalDistance';
import './App.css';

function App() {
  const [activities, setActivities] = useState([]);

  const handleAddActivity = (activity) => {
    setActivities([activity, ...activities]);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Workout Diary</h1>
      </header>
      
      <main className="app-main">
        <InputForm onAddActivity={handleAddActivity} />
        <ActivityList activities={activities} />
        <TotalDistance activities={activities} />
      </main>
    </div>
  );
}

export default App;
