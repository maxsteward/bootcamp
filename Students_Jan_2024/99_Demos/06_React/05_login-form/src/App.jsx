import { useState } from 'react'
import './App.css'

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)

  const handleShowPassword = () => {
    setShowPassword(!showPassword)
  }

  return (
    <>
      <h3>Login Form</h3>
      <form className="form">

        <div>
          <input type="email" name="email" id="email" placeholder="Please enter your email" />
        </div>

        <div>
          <input type={showPassword ? "text" : "password"} placeholder="Please enter password"/>
          <input type="checkbox" onChange={handleShowPassword} />
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default LoginForm
