import React from 'react'
import './NewLetter.css'
function NewLetter() {
  return (
    <div className='newsletter'> 
      <h1>Get Exclusive Ofeers on Your Email</h1>
      <p>Subscribe to our newletter and stay updated </p>
      <div>
        <input type='email' placeholder='Your email id' />
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default NewLetter
