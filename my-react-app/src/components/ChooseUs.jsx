import React from 'react'
import './ChooseUs.css'
import logo from '../assets/image1.png'
import logo2 from '../assets/image2.png'
import logo3 from '../assets/image3.png'
import logo4 from '../assets/image4.png'
import ChooseCard from './ChooseCard'
const ChooseUs = () => {
  return (
    <div className='section-choose'>
       <h1>Why Choose Us</h1>
      <div className='choose-card'>

       <ChooseCard image={logo} title="Transparent profit system" parag="No hidden fees. Know exactly what you earn and how you earn everything is clearly tracked and displayed."/>

        <ChooseCard image={logo2} title="Fixed Daily Income" parag="Enjoy a guaranteed 1% daily
return on your investment
without market risk or
fluctuation."/>
         <ChooseCard image={logo3} title="Real Time Dashboard
Tracking" parag="Monitor your earnings, referrals,
and withdrawals with a live, easy
to-use dashboard anytime,
anywhere."/>
          <ChooseCard image={logo4} title="Trusted by Hundreds
of Investors" parag="Our platform is backed by a
strong and growing community
who trust us for timely payouts
and reliable service."/>
      </div>
    </div>
  )
}

export default ChooseUs
