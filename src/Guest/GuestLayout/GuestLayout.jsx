import React from 'react'
import GuestRoutes from '../../Routes/GuestRoutes';
import Navbar from '../Components/Navbar/Navbar';
import GuestDashboard from '../Pages/GuestDashboard/GuestDashboard';




const GuestLayout = () => {
  return (
      <>
     <div>
      
     
        
      <div><Navbar/></div>
      
      <div><GuestDashboard/></div>
        <div><GuestRoutes/></div>
        </div>
    
       </>
  )
}

export default GuestLayout