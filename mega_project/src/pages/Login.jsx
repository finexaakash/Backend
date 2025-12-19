import React from 'react'
// FIX: Use uppercase convention for the alias
import { Login as LoginComponent } from '../components' 
function Login() {
  return (
    <div className='py-8'>
        {/* Use the correct capitalized alias */}
        <LoginComponent /> 
    </div>
  )
}

export default Login