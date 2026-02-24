import { useState } from 'react';
import { skillList } from './data.js'; 
import './App.css';

function App() {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < skillList.length - 1) {
      setIndex(index + 1);
    }
  };

  const handleBack = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

 
  let currentItem = skillList[index];

  return (
    <div className="main-container">
      <div className="card">
        <h1 className="title">10 Things that Require Zero Talent</h1>
        <p className="subtitle">by Dave Vincent Isip</p>

        <div className="content-area">
          
          <img 
            src={currentItem.url} 
            alt={currentItem.alt} 
            className="skill-image" 
          />
          <h2 className="skill-title">{currentItem.thing}</h2>
          <p className="skill-description">{currentItem.detail}</p>
        </div>

        <div className="button-group">
          <button 
            onClick={handleBack} 
            disabled={index === 0}
            className="nav-btn"
          >
            BACK
          </button>
          
          <button 
            onClick={handleNext} 
            disabled={index === skillList.length - 1}
            className="nav-btn"
          >
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;