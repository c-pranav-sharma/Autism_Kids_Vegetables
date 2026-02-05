import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vegetables } from './data';
import { VeggieImage } from './Learn'; // Reuse the image component

function Quiz() {
    const navigate = useNavigate();
    const [score, setScore] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [quizOptions, setQuizOptions] = useState([]);
    const [feedback, setFeedback] = useState("");

    // Routine Logic State
    const [goal, setGoal] = useState(null); // The target count (e.g., 3)
    const [progress, setProgress] = useState(0); // Current correct answers in this session
    const [goalReached, setGoalReached] = useState(false);

    const speak = (text) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    // Initialize quiz & Load Goal
    useEffect(() => {
        const savedRoutine = localStorage.getItem('veggie_routine');
        if (savedRoutine) {
            const parsed = JSON.parse(savedRoutine);
            setGoal(parseInt(parsed.veggieCount));
        }
        generateQuestion();
    }, []);

    // Effect to speak the question when it changes
    useEffect(() => {
        if (currentQuestion && !goalReached) {
            const timer = setTimeout(() => {
                speak(`Find the ${currentQuestion.name}`);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [currentQuestion, goalReached]);

    // Effect to speak feedback when it changes
    useEffect(() => {
        if (feedback === "Correct!") {
            speak("Good job!");
        } else if (feedback === "Try Again") {
            speak("Try again");
        }
    }, [feedback]);

    const generateQuestion = () => {
        const randomVeg = vegetables[Math.floor(Math.random() * vegetables.length)];

        // Logic: Get 3 distinct wrong options
        const distractors = vegetables
            .filter(v => v.id !== randomVeg.id)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3);

        const options = [randomVeg, ...distractors].sort(() => 0.5 - Math.random());

        setCurrentQuestion(randomVeg);
        setQuizOptions(options);
        setFeedback("");
    };

    const handleAnswer = (selectedName) => {
        // Load existing stats
        const stats = JSON.parse(localStorage.getItem('veggie_stats') || '{}');
        const vegName = currentQuestion.name;

        // Initialize if not exists
        if (!stats[vegName]) {
            stats[vegName] = { correct: 0, wrong: 0 };
        }

        if (selectedName === currentQuestion.name) {
            stats[vegName].correct += 1; // Increment correct

            const newScore = score + 1;
            const newProgress = progress + 1;

            setScore(newScore);
            setFeedback("Correct!");
            setProgress(newProgress);

            // Check Routine Goal
            if (goal && newProgress >= goal) {
                setTimeout(() => {
                    setGoalReached(true);
                    speak(`Goal complete! You found ${goal} vegetables!`);
                }, 1000);
            } else {
                setTimeout(generateQuestion, 1500);
            }
        } else {
            stats[vegName].wrong += 1; // Increment wrong
            setFeedback("Try Again");
        }

        // Save updated stats
        localStorage.setItem('veggie_stats', JSON.stringify(stats));
    };

    if (goalReached) {
        return (
            <div className="support-container fade-in" style={{ textAlign: 'center' }}>
                <div className="hero-emoji">🏆</div>
                <h1>Daily Goal Met!</h1>
                <p style={{ fontSize: '1.4rem', margin: '20px 0' }}>
                    Amazing! You found <b>{goal}</b> vegetables just like you planned!
                </p>
                <button className="back-btn" onClick={() => navigate('/')}>Back Home</button>
            </div>
        );
    }

    if (!currentQuestion) return <div>Loading Quiz...</div>;

    return (
        <div className="quiz-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                {goal && <div className="goal-pill">Goal: {progress} / {goal}</div>}
                <div className="score" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Score: {score}</div>
            </div>

            <h2>Where is the <span className="highlight">{currentQuestion.name}</span>?</h2>

            <div className="grid-container quiz-grid">
                {quizOptions.map((veg) => (
                    <div
                        key={veg.id}
                        className="card"
                        style={{ backgroundColor: "#ffffff", border: "2px solid #eee" }}
                        onClick={() => handleAnswer(veg.name)}
                    >
                        <VeggieImage src={veg.image} alt={veg.name} emoji={veg.emoji} />
                    </div>
                ))}
            </div>

            <div className={`feedback ${feedback === "Correct!" ? "success" : "error"}`}>
                {feedback}
            </div>
            <button className="back-btn" onClick={() => navigate('/')}>Quit Quiz</button>

            <style>{`
                .goal-pill {
                    background: #e8f5e9;
                    color: #2e7d32;
                    padding: 5px 15px;
                    border-radius: 20px;
                    font-weight: bold;
                    font-size: 0.9rem;
                    border: 1px solid #c8e6c9;
                }
            `}</style>
        </div>
    );
}

export default Quiz;
