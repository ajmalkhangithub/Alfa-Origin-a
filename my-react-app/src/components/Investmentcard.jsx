import React from 'react';
import './Investment.css';

const Investmentcard = (props) => {
  return (
    <div className="product-box">
      <div className="description">
        <h4 className="title" >{props.title}</h4>
        <h6 className="parag1">{props.parag}</h6>
        <p className="p1" >{props.p1}</p>
        <button className="desc-btn">{props.choose}</button>
      </div>

      <div className="price-description">
        <p><span className="label">Investment:</span>{props.investA}</p>
        <p><span className="label">Daily Return:</span>{props.Daily}</p>
        <p><span className="label ">Weekly :</span>{props.Weeki}</p>
        <p><span className="label">Weeks:</span>{props.weeks}</p>
        <p><span className="label">Months:</span>{props.months}</p>
      </div>
    </div>
  );
};

export default Investmentcard;
