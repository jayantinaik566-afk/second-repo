import React from 'react'
import './Book.css'
import pic1 from '../assets/pic1.jpg'
import pic3 from '../assets/pic3.jpg'

const Book=()=> {
  return (
    <div className="main">
      <div className="content">
        <div className="left">
          <div className="l2"><img src={pic1} width="70px" height="70px" padding-bottom="40px"></img></div>
          <div className="l3">Vedhashree Professional Beauty Parlor and Makeup Studio</div>
          </div>
        <div className="right">
         <div className="t1">About</div>
         <div className="t2">Services</div>
         <div className="t3">Gallery</div>
         <div className="t4">ContactUs</div>
        </div>
      </div>
      <div className="icon">
        <h1>Skin Care Glow</h1>
        <p>Glow naturally with our nourishing facial and skin care treatments.</p>
      <div className="button">Book Now</div>
      </div>

      
    </div>
  )
}

export default Book
