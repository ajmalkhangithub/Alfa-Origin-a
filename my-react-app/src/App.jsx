import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Herosection from './components/Herosection'
import Logomarquee from './components/Logomarquee'
import Work from './components/Work'
import Investment from './components/Investment'
import Trusted from './components/Trusted'
import './index.css'
import ChooseUs from './components/ChooseUs'
import Faqs from './components/Faqs'
import Group from './components/Group'

const App = () => {
  return (
    <div className='container' style={{ overflowX:'hidden'}}>
      <Navbar />
      <Herosection />
      <Logomarquee />
      <Work />
      <Investment/>
     <ChooseUs/>
     <Trusted/>
     <Faqs/>
   <Group/>
    </div>
  )
}

export default App
