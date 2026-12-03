import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const Authguard = ({token, redirectPath="/login", children}) => {
 if(!token){
  return  <Navigate to={redirectPath}/>
  
 }else{
    return children?children:<Outlet/>
 }
}

export default Authguard