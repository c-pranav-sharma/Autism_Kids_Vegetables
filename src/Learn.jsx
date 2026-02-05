import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vegetables } from './data';

const VeggieImage = ({ src, alt, emoji }) => {
    const [imgError, setImgError] = useState(false);

    if (imgError) {
        return <div className="emoji-fallback">{emoji}</div>;
    }
    return (
        <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            loading="lazy"
        />
    );
};

function Learn() {
    const navigate = useNavigate();

    const speak = (text) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
    };

    return (
        <>
            <div className="grid-container">
                {vegetables.map((veg) => (
                    <div
                        key={veg.id}
                        className="card"
                        style={{ backgroundColor: veg.color }}
                        onClick={() => speak(veg.name)}
                    >
                        <VeggieImage src={veg.image} alt={veg.name} emoji={veg.emoji} />
                        <h3>{veg.name}</h3>
                    </div>
                ))}
            </div>
            <button className="back-btn" onClick={() => navigate('/')}>Back Home</button>
        </>
    );
}

export default Learn;
export { VeggieImage }; // Export for reuse if needed
