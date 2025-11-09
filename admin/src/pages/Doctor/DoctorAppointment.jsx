import React from 'react'

import { DoctorContext } from '../../context/DoctorContext'
import { useEffect } from 'react'
import { useContext } from 'react'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const DoctorAppointment = () => {
 const { dToken, appointments, getAppointments,completeAppointment,cancelAppointment } = useContext(DoctorContext);

  const {calculateAge,slotDateFormat,currency}=useContext(AppContext)
  useEffect(()=>{
    if(dToken){
      getAppointments()
    }
    

  },[dToken])
  
  

  return (
  <div className="max-w-6xl mx-auto my-5 p-2">
    <h2 className="text-lg font-semibold mb-3">All Appointments</h2>

    <div className="bg-white border rounded overflow-y-auto max-h-[80vh] min-h-[50vh]">
      {/* Header - hidden on mobile */}
      <div className="hidden sm:grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] py-3 px-4 border-b font-medium text-gray-600">
        <p>#</p>
        <p>Patient</p>
        <p>Payment</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Fees</p>
        <p>Action</p>
      </div>

      {appointments.length === 0 && (
        <p className="p-4 text-center text-gray-500">No appointments found</p>
      )}

      {appointments.map((item, index) => (
        <div
          key={index}
          className="flex flex-wrap sm:grid sm:grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] items-center gap-2 sm:gap-4 py-3 px-4 border-b hover:bg-gray-50"
        >
          <p>{index + 1}</p>

          <div className="flex items-center gap-2">
            <img
              src={item.userData.image}
              alt={item.userData.name}
              className="w-8 h-8 rounded-full"
            />
            <p>{item.userData.name}</p>
          </div>

         <div
  className={`px-2 py-1 text-xs font-medium text-white 
              ${item.payment ? 'bg-green-500' : 'bg-blue-500'} 
              rounded-full text-center`}
>
  {item.payment ? 'Online' : 'Cash'}
</div>

          <p>{calculateAge(item.userData.dob)}</p>
          <p>
            {slotDateFormat(item.slotDate)}, {item.slotTime}
          </p>
          <p>{currency}{item.amount}</p>
          {
            item.cancelled
            ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
            :item.isCompleted
            ? <p className='text-green-500 text-xs font-medium'>Completed</p>
            :
            <div className="flex items-center gap-2">
            <img onClick={()=>cancelAppointment(item._id)}
              src={assets.cancel_icon}
              alt="Cancel"
              className="w-6 h-6 cursor-pointer"
            />
            <img  onClick={()=>completeAppointment(item._id)}
              src={assets.tick_icon}
              alt="Complete"
              className="w-6 h-6 cursor-pointer"
            />
          </div>
          }

          
        </div>
      ))}
    </div>
  </div>
);

    
}

export default DoctorAppointment
