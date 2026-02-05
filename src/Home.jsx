import React from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-container fade-in">
            {/* HERO SECTION */}
            <div className="hero-section">
                <div className="hero-emoji">🥦</div>
                <h1>Welcome to Veggie Learn!</h1>
                <p>The fun way to learn about healthy eating.</p>
            </div>

            {/* FEATURE GRID */}
            <div className="menu-grid">

                {/* Learn Card */}
                <div
                    className="menu-card learn-card"
                    onClick={() => navigate('/learn')}
                >
                    <div className="card-icon">📚</div>
                    <h3>Start Learning</h3>
                    <p>Explore 15 amazing vegetables.</p>
                </div>

                {/* Quiz Card */}
                <div
                    className="menu-card quiz-card"
                    onClick={() => navigate('/quiz')}
                >
                    <div className="card-icon">🎮</div>
                    <h3>Play Quiz</h3>
                    <p>Test your knowledge!</p>
                </div>

                {/* Routine Card */}
                <div
                    className="menu-card routine-card"
                    onClick={() => navigate('/routine')}
                >
                    <div className="card-icon">📅</div>
                    <h3>My Routine</h3>
                    <p>Set goals & get reminders.</p>
                </div>

                {/* Support Card */}
                <div
                    className="menu-card support-card"
                    onClick={() => navigate('/support')}
                >
                    <div className="card-icon">🧡</div>
                    <h3>Parents Corner</h3>
                    <p>Help & FAQs for parents.</p>
                </div>

            </div>
        </div>
    );
}

export default Home;
