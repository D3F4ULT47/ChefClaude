import GlobeIcon from '../assets//LOGO1.png'
import react from "react"
import { MODES } from './ModeSwitcher.jsx'

export default function Header({ currentMode = 'chef' }){
  const modeData = MODES[currentMode] || MODES.chef;
  
  return (
<header className="header">
  <nav className='Navbar' style={{
    backgroundColor: "white",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    borderBottom: `3px solid ${modeData.color}`
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <span className="mode-header-icon" style={{ fontSize: '40px' }}>{modeData.icon}</span>
      <span className='Text' style={{
        color: modeData.color,
        fontSize: 32,
        fontFamily: "Poppins",
        fontWeight: 600
      }}>{modeData.name}</span>
    </div>
  </nav>
  </header>
  )
}