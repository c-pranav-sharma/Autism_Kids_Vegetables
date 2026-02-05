import React, { Component } from 'react';
import { Navigate } from 'react-router-dom'; // Using Navigate component for class-based redirect
import './App.css';

class SupportPage extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeTab: 'contact',
            formData: {
                name: '',
                parentName: '',
                email: '',
                message: '',
                category: 'general'
            },
            submitted: false,
            redirect: false // New state for redirection
        };
    }

    handleInputChange = (e) => {
        const { name, value } = e.target;
        this.setState((prevState) => ({
            formData: {
                ...prevState.formData,
                [name]: value
            }
        }));
    };

    handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Submitted:', this.state.formData);
        setTimeout(() => {
            this.setState({ submitted: true });
            setTimeout(() => {
                this.setState({
                    submitted: false,
                    formData: {
                        name: '',
                        parentName: '',
                        email: '',
                        message: '',
                        category: 'general'
                    }
                });
            }, 3000);
        }, 500);
    };

    switchTab = (tab) => {
        this.setState({ activeTab: tab });
    };

    render() {
        const { activeTab, formData, submitted, redirect } = this.state;

        if (redirect) {
            return <Navigate to="/" />;
        }

        return (
            <div className="support-container fade-in">
                <div className="support-header">
                    <h2>🥕 Veggie Support Center</h2>
                    <p>We're here to help you and your little learner!</p>
                </div>

                <div className="support-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'contact' ? 'active' : ''}`}
                        onClick={() => this.switchTab('contact')}
                    >
                        ✏️ Write to Us
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
                        onClick={() => this.switchTab('faq')}
                    >
                        ❓ Common Questions
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'progress' ? 'active' : ''}`}
                        onClick={() => this.switchTab('progress')}
                    >
                        📊 Progress
                    </button>
                </div>

                <div className="support-content">
                    {activeTab === 'contact' && (
                        <div className="contact-form-wrapper">
                            {submitted ? (
                                <div className="success-message">
                                    <h3>🎉 Message Sent!</h3>
                                    <p>Thanks for reaching out! We'll get back to you shortly.</p>
                                </div>
                            ) : (
                                <form className="support-form" onSubmit={this.handleSubmit}>
                                    <div className="form-group">
                                        <label>Kid's Name (Optional)</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={this.handleInputChange}
                                            placeholder="e.g. Timmy"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Parent's Name</label>
                                        <input
                                            type="text"
                                            name="parentName"
                                            required
                                            value={formData.parentName}
                                            onChange={this.handleInputChange}
                                            placeholder="Your Name"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={this.handleInputChange}
                                            placeholder="parent@example.com"
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label>Topic</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={this.handleInputChange}
                                        >
                                            <option value="general">General Question</option>
                                            <option value="technical">App Issue</option>
                                            <option value="content">Content Suggestion</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows="4"
                                            value={formData.message}
                                            onChange={this.handleInputChange}
                                            placeholder="How can we help?"
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="submit-btn" style={{ marginTop: "1rem" }}>
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    )}

                    {activeTab === 'faq' && (
                        <div className="faq-list">
                            <div className="faq-item">
                                <h4>🔊 Sound not working?</h4>
                                <p>Make sure your device volume is up. Sometimes browsers block auto-play until you interact with the page.</p>
                            </div>
                            <div className="faq-item">
                                <h4>🥦 Can I add more vegetables?</h4>
                                <p>Currently, the vegetable list is fixed, but we plan to add a 'Custom Veggie' feature in the next update!</p>
                            </div>
                            <div className="faq-item">
                                <h4>📱 Does this work on iPad?</h4>
                                <p>Yes! Veggie Learn is fully responsive and works great on tablets and phones.</p>
                            </div>
                            <div className="faq-item">
                                <h4>🔒 Is my data safe?</h4>
                                <p>Absolutely. We don't store any personal data. This app runs entirely in your browser.</p>
                            </div>
                        </div>
                    )}

                    {activeTab === 'progress' && (
                        <ProgressTab />
                    )}
                </div>

                <button className="back-btn" onClick={() => this.setState({ redirect: true })} style={{ marginTop: "2rem" }}>
                    Back Home
                </button>
            </div>
        );
    }
}


// Progress Tab Component
const ProgressTab = () => {
    const statsJSON = localStorage.getItem('veggie_stats');
    const stats = statsJSON ? JSON.parse(statsJSON) : {};

    // Convert to array
    const entries = Object.entries(stats);

    // Filter Logic
    // Stars: More correct than wrong
    const stars = entries.filter(([_, data]) => data.correct >= data.wrong && data.correct > 0);
    // Practice: More wrong or equal
    const practice = entries.filter(([_, data]) => data.wrong > data.correct);

    const clearStats = () => {
        if (window.confirm("Are you sure you want to reset all progress?")) {
            localStorage.removeItem('veggie_stats');
            window.location.reload(); // Simple reload to refresh state
        }
    };

    if (entries.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
                <h3>No Data Yet! 🧐</h3>
                <p>Play the Quiz to start tracking progress.</p>
            </div>
        );
    }

    return (
        <div className="progress-report" style={{ textAlign: 'left' }}>

            <div className="report-section" style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#f1c40f' }}>🌟 Super Star Veggies</h3>
                {stars.length > 0 ? (
                    <div className="chip-container">
                        {stars.map(([veg, data]) => (
                            <span key={veg} className="veg-chip star">
                                {veg} <small>({data.correct}✅)</small>
                            </span>
                        ))}
                    </div>
                ) : <p>Keep practicing to get stars!</p>}
            </div>

            <div className="report-section" style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#e74c3c' }}>💪 Needs Practice</h3>
                {practice.length > 0 ? (
                    <div className="chip-container">
                        {practice.map(([veg, data]) => (
                            <span key={veg} className="veg-chip practice">
                                {veg} <small>({data.wrong}❌)</small>
                            </span>
                        ))}
                    </div>
                ) : <p>Wow! No tricky veggies found yet.</p>}
            </div>

            <button onClick={clearStats} style={{ fontSize: '0.9rem', background: '#95a5a6', padding: '8px 16px', marginTop: '1rem' }}>
                Reset Progress
            </button>

            <style>{`
                .chip-container { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
                .veg-chip { padding: 8px 15px; border-radius: 20px; font-weight: bold; background: #eee; }
                .veg-chip.star { background: #fff9c4; border: 1px solid #fbc02d; color: #f57f17; }
                .veg-chip.practice { background: #ffcdd2; border: 1px solid #e57373; color: #c62828; }
            `}</style>
        </div>
    );
};

export default SupportPage;
