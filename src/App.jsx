import React, { useState } from 'react';

const DANCERS = [
    { id: 'shermin', name: 'Shermin', style: 'Cheerleader', video: 'dancers/shermin_idle.webm' },
    { id: 'wade', name: 'Wade', style: 'Breakdancer', video: 'dancers/wade_idle.webm' },
    { id: 'amanda', name: 'Amanda', style: 'Urbandancer', video: 'dancers/amanda_idle.webm' },
    { id: 'cobey', name: 'Cobey', style: 'Modern Salsa', video: 'dancers/cobey_idle.webm' },
    { id: 'daniel', name: 'Daniel', style: 'Latin Jumper', video: 'dancers/daniel_idle.webm' },
    { id: 'jarvis', name: 'Jarvis', style: 'Hiphop', video: 'dancers/jarvis_idle.webm' },
    { id: 'jerome', name: 'Jerome', style: 'Acrobatic', video: 'dancers/jerome_idle.webm' },
    { id: 'seth', name: 'Seth', style: 'Exercise', video: 'dancers/seth_idle.webm' },
];

function App() {
    const [currentDancer, setCurrentDancer] = useState(DANCERS[0]); // Default to Shermin

    const handleDancerChange = (e) => {
        const dancerId = e.target.value;
        const dancer = DANCERS.find(d => d.id === dancerId);
        setCurrentDancer(dancer);
    };

    return (
        <div className="app-container">
            {/* Dancer Character */}
            <div
                className="dancer-container"
                style={{
                    width: '100%',
                    height: '100%',
                    background: 'transparent',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <video
                    key={currentDancer.id}
                    src={currentDancer.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        pointerEvents: 'none',
                    }}
                    onError={(e) => console.error("Video error:", e)}
                />
            </div>

            {/* Controls */}
            <div className="controls-trigger">
                <div className="controls">
                    <select
                        value={currentDancer.id}
                        onChange={handleDancerChange}
                        style={{
                            background: 'transparent',
                            color: 'white',
                            border: '1px solid rgba(255,255,255,0.3)',
                            borderRadius: '8px',
                            padding: '4px 8px',
                            fontFamily: 'inherit'
                        }}
                    >
                        {DANCERS.map(d => (
                            <option key={d.id} value={d.id} style={{ color: 'black' }}>
                                {d.name} ({d.style})
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}

export default App;
