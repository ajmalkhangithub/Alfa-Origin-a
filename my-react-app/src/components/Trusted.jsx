import React from 'react';
import TrustedCard from './TrustedCard';
import './Trusted.css';
import image11 from '../assets/aysha.jpg'
import image12 from '../assets/david.jpg'
import image13 from '../assets/sana.jpg'
import image14 from '../assets/lee.jpg'
import image15 from '../assets/hira.jpg'
import image16 from '../assets/ali.jpg'
const Trusted = () => {
  return (
    <div className='section-trusted'>
      <h1>Trusted Reviews</h1>
      <div className='section-trust'>

      <TrustedCard
        image={image11}
        name="Ayesha Khan"
        rating={5}
        description="The team exceeded my expectations!
        They designed a stunning, user
        friendly app for my business and
        delivered it on time. Highly
        recommend their services!"
        />
       <TrustedCard
        image={image12}
        name="David Patel"
        rating={5}
        description="Fantastic experience from start to
finish. Their web development team
built us a high-performance website
that looks great and works
flawlessly. Super professional!"
      bgColor="#f7f7f7" />
       <TrustedCard
        image={image13}
        name="Sana Malik"
        rating={5}
        description="I was impressed by their SEO
strategy we saw traffic improve
within weeks! Plus, the design team
gave our brand a fresh, modern look.
Truly talented people."
      />
       <TrustedCard
        image={image14}
        name="Michael Lee"
        rating={5}
        description="Clean code, creative design, and
constant communication. They
developed a mobile app for us that
users absolutely love. Would work
with them again 100%."
      />
        <TrustedCard
        image={image15}
        name="Hira Sheikh"
        rating={5}
        description="Their UI/UX work is next-level! My
web app is not only beautiful but
also super easy to use. Their
attention to detail is unmatched."
     bgColor="#f7f7f7"  />
        <TrustedCard
        image={image16}
        name="Ali Raza"
        rating={5}
        description="From SEO to app development, they
handled everything smoothly. The
results speak for themselves better
rankings, more traffic, and a faster
app. Great job, team!"
      />
   
</div>
    </div>
  );
};

export default Trusted;
