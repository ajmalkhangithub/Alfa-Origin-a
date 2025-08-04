import React from 'react';
import Investmentcard from './Investmentcard';
import './Investment.css';

const Investment = () => {
  return (
    <div className='investment'>
      <h1>Investment Plans</h1>
      <p>Choose Your Plan, Grow Your Income Daily. Simple, Secure, and Scalable Returns.</p>

      {/* First row: 4 cards */}
      <div className='mult-cards'>
        <Investmentcard title="Bronze" parag="Start Small, Earn Steady." p1="Perfect for first-time investors looking for daily returns." choose="Choose Plan" investA="$100" Daily="$1.0" Weeki="$5.0" weeks="14.29" months="3.57" />
        <Investmentcard title="Silver" parag="Double the Growth" p1="Step up your earnings with consistent daily profits." choose="Choose Plan" investA="$200" Daily="$2.0" Weeki="$10.0" weeks="14.29" months="3.57" />
        <Investmentcard title="Gold" parag="Solid Returns" p1="Ideal for steady passive income with minimal risk." choose="Choose Plan" investA="$300" Daily="$3.0" Weeki="$15.0" weeks="14.29" months="3.57" />
        <Investmentcard title="Platinum" parag="Premium Growth" p1="Maximize your profits with daily compounding." choose="Choose Plan" investA="$500" Daily="$5.0" Weeki="$25.0" weeks="14.29" months="3.57" />
      </div>

      {/* Second row: 2 cards */}
      <div className='mult-cards two-row'>
        <Investmentcard title="Diamond" parag="Elite Investment" p1="Exclusive plan with high returns for serious investors." choose="Choose Plan" investA="$100" Daily="$10.0" Weeki="$50.0" weeks="14.29" months="3.57" />
        <Investmentcard title="Titanium" parag="Enterprise Tier" p1="Best suited for long-term stable growth." choose="Choose Plan" investA="$200" Daily="$20.0" Weeki="$100.0" weeks="14.29" months="3.57" />
      </div>
    </div>
  );
};

export default Investment;
