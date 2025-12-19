import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        // Sends the logout request to Appwrite, then dispatches the Redux action
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    // FIX: Corrected 'inline-bock' to 'inline-block'
    className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full' 
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn