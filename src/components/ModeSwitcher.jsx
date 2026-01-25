import './index.css'

const MODES = {
  chef: { name: 'Chef Claude', icon: '👨‍🍳', color: '#F33B3B' },
  study: { name: 'Study Claude', icon: '📚', color: '#4A90E2' },
  general: { name: 'Claude', icon: '💬', color: '#50C878' },
  code: { name: 'Code Claude', icon: '💻', color: '#9B59B6' }
};

export default function ModeSwitcher({ currentMode, onModeChange }) {
  return (
    <div className="mode-switcher">
      {Object.entries(MODES).map(([modeKey, modeData]) => (
        <button
          key={modeKey}
          className={`mode-button ${currentMode === modeKey ? 'active' : ''}`}
          onClick={() => onModeChange(modeKey)}
          style={{
            '--mode-color': modeData.color
          }}
        >
          <span className="mode-icon">{modeData.icon}</span>
          <span className="mode-name">{modeData.name}</span>
        </button>
      ))}
    </div>
  );
}

export { MODES };
