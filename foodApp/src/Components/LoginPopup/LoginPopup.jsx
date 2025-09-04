import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
const LoginPopup = ({setShowLogin}) => {
    const[currentState, setCurrentState] = useState("login")
  return (
    <div className='login-popup'>
        
        <form className="login-popup-container">
            <div className="login-popup-title">
              <h2>{currentState}</h2>
              <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login-popup-inputs">
                {currentState === "login" ? <></> : <input type="text" placeholder='Enter your name ' required />}
                
                <input type="email" placeholder='Enter your email' required />
                <input type="password" placeholder='Enter your password' required />
            </div>
            <button>{currentState === "Sign Up" ? "create account" : "signIn"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required/>
                <p>by continuoing, I agree to the terms and conditions and privacy policy</p>
            </div>
            {currentState === "login" ? <p>create a new account? <span onClick={()=>setCurrentState("Sign Up")}>click here</span></p>
            :<p>Already have an account? <span onClick={()=>setCurrentState("login")}>Login here</span></p>}
        </form>
    </div>
  )
}

export default LoginPopup