import GlobeIcon from '../assets//LOGO1.png'
import react from "react"
import { MODES } from './ModeSwitcher.jsx'

export default function Header({ currentMode = 'chef' }){
  const modeData = MODES[currentMode] || MODES.chef;
  
  return (
<header className="header">
  <nav className='Navbar' style={{
    backgroundColor: "white",
    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
    borderBottom: "1px solid #e5e5e5"
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <span className="mode-header-icon" style={{ fontSize: '32px' }}>{modeData.icon}</span>
      <span className='Text' style={{
        color: '#333',
        fontSize: 24,
        fontFamily: "Poppins",
        fontWeight: 600
      }}>{modeData.name}</span>
    </div>
  </nav>
  </header>
  )
}