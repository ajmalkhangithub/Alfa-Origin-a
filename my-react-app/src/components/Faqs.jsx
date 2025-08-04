import React from 'react'
import { useState } from 'react'
import './Faqs.css'
// import logo from '../assets/Frame1.png'
import logo1 from '../assets/SVG.png'
const Faqs = () => {
   const [showAnswer, setShowAnswer] = useState(false);

  const handleToggle = () => {
    setShowAnswer(prev => !prev);
  };
  return (
    <div className='faq-main-section'>
      <h1>FAQs ?</h1>
       <div className='faq-content'>
      <p className='para-faq'>How long before I see results?</p>
      
      <div className='faq-content1' onClick={handleToggle} style={{ cursor: 'pointer' }}>
        <img src={logo1} alt="logo1" />
      </div>

   {showAnswer && <p className="faq-answer">You will typically see results within 2 to 4 weeks, depending on the consistency of your efforts.</p>}

    </div>
      <hr className='hr-faq' />
       <div className='faq-content'>
   
     <p className='para-faq'>How long before I see results?</p>
      <div className='faq-content1' onClick={handleToggle}><img src={logo1} alt="logo1" /></div>
      </div>
      {showAnswer && <p className="faq-answer">You will typically see results within 2 to 4 weeks, depending on the consistency of your efforts.</p>}

      <hr className='hr-faq' />
       <div className='faq-content'>
   
     <p className='para-faq'>How long before I see results?</p>
      <div className='faq-content1'><img src={logo1} alt="logo1" /></div>
      </div>
      <hr className='hr-faq' />
       <div className='faq-content'>
   
     <p className='para-faq'>How long before I see results?</p>
      <div className='faq-content1'><img src={logo1} alt="logo1" /></div>
      </div>
      <hr className='hr-faq' />
       <div className='faq-content'>
     {/* <div><img src={logo} alt="" /></div>  */}
     <p className='para-faq'>How long before I see results?</p>
      <div className='faq-content1'><img src={logo1} alt="logo1" /></div>
     
      </div>
       <p className='parata'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla convallis egestas rhoncus. Donec facilisis, nulla at fringilla hendrerit, libero justo
vehicula nisi, at aliquam metus leo at metus.</p>
      <hr className='hr-faq' />
       <div className='faq-content'>
     {/* <div><img src={logo} alt="" /></div>  */}
     <p className='para-faq'>How long before I see results?</p>
      <div className='faq-content1'><img src={logo1} alt="logo1" /></div>
      </div>
  
    </div>
  )
}

export default Faqs
