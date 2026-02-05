import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css'; // Reuse main styles

const Routine = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        timeOfDay: 'morning',
        veggieCount: '3',
        reminder: 'yes'
    });
    const [submitted, setSubmitted] = useState(false);

    // Load saved routine on mount
    useEffect(() => {
        const savedRoutine = localStorage.getItem('veggie_routine');
        if (savedRoutine) {
            setFormData(JSON.parse(savedRoutine));
        }
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Save to localStorage
        localStorage.setItem('veggie_routine', JSON.stringify(formData));
        console.log('Routine Saved:', formData);

        setSubmitted(true);
    };

    return (
        <div className="support-container fade-in">
            <div className="support-header">
                <h2>📅 Daily Learning Routine</h2>
                <p>Set a goal to become a veggie expert!</p>
            </div>

            {!submitted ? (
                <form className="support-form" onSubmit={handleSubmit}>

                    {/* Time of Day */}
                    <div className="form-group">
                        <label>When do you want to learn vegetables?</label>
                        <select
                            name="timeOfDay"
                            value={formData.timeOfDay}
                            onChange={handleInputChange}
                        >
                            <option value="morning">🌅 Morning</option>
                            <option value="afternoon">☀️ Afternoon</option>
                            <option value="evening">🌙 Evening</option>
                        </select>
                    </div>

                    {/* Veggie Count */}
                    <div className="form-group">
                        <label>How many vegetables today?</label>
                        <select
                            name="veggieCount"
                            value={formData.veggieCount}
                            onChange={handleInputChange}
                        >
                            <option value="1">1 Veggie</option>
                            <option value="2">2 Veggies</option>
                            <option value="3">3 Veggies</option>
                        </select>
                    </div>

                    {/* Reminder Toggle */}
                    <div className="form-group">
                        <label>Send me a reminder?</label>
                        <div style={{ display: 'flex', gap: '20px', fontSize: '1.1rem' }}>
                            <label style={{ fontWeight: 'normal', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type="radio"
                                    name="reminder"
                                    value="yes"
                                    checked={formData.reminder === 'yes'}
                                    onChange={handleInputChange}
                                    style={{ width: 'auto', marginRight: '10px' }}
                                />
                                🔔 Yes
                            </label>
                            <label style={{ fontWeight: 'normal', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                                <input
                                    type="radio"
                                    name="reminder"
                                    value="no"
                                    checked={formData.reminder === 'no'}
                                    onChange={handleInputChange}
                                    style={{ width: 'auto', marginRight: '10px' }}
                                />
                                🔕 No
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="submit-btn" style={{ backgroundColor: '#9b59b6' }}>
                        Save Routine
                    </button>
                </form>
            ) : (
                <div className="success-message">
                    <h3>✅ Routine Saved!</h3>
                    <p>We'll help you stick to your goal of learning {formData.veggieCount} veggies in the {formData.timeOfDay}!</p>
                    <button className="back-btn" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>
                        Back to Home
                    </button>
                </div>
            )}

            {!submitted && (
                <button className="back-btn" onClick={() => navigate('/')} style={{ marginTop: "2rem" }}>
                    Back Home
                </button>
            )}
        </div>
    );
};

export default Routine;
