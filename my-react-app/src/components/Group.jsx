import React from 'react'
import logo from '../assets/Logo.png'
import './Group.css'
const Group = () => {
  return (
    <div className='group-section'>
      <div className="image-group">
       <img src={logo} alt="" />
      </div>
      <h3>Ready to Start Earning?</h3>
      <p className='group-para'>Join our growing community and turn your investment into daily income.</p>
    

      <div className='group-btn'>
      <button className='grp-btn'>Get Started</button>
      </div>
      <hr className='grp-hr' />
      <div>

     <p className='grp-para'>Copyright ©2024 seashell.com all rights reserved.</p>
      </div>
    </div>
  )
}

export default Group
