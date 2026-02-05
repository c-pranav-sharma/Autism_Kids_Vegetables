import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './Home';
import Learn from './Learn';
import Quiz from './Quiz';
import SupportPage from './Support';
import Routine from './Routine';

function App() {
  return (
    <div className="container">
      <header>
        <h1>Veggie Learn</h1>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/routine" element={<Routine />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;