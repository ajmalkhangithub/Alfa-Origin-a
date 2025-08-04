import React from 'react'
import './Logomarquee.css'
import logo from '../assets/out.png' 
const Logomarquee = () => {
  return (
    <div className="logomarquee">
      <div className="marquee">
        <span>

            <img src={logo}  alt='logo'/>
        </span>
        
        
      </div>
    </div>
  )
}

export default Logomarquee
