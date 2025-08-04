import React from 'react'
import "./ChooseUs.css"

const ChooseCard = (props) => {
  return (
    <div className="card-container">
            <div className="card1">
                <img src={props.image} alt="logo"  className='image'/>
                <h4 className='h4'>{props.title}</h4>
                <p className='p2 para'>{props.parag}
    </p>
            </div>
           </div>
           
  )
}

export default ChooseCard
