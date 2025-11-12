import React, { useContext } from 'react'
import { AppContext } from '../contex/AppContext'

// FIX 1: Rename the component
const MyConsultation = () => {

// FIX 2: Destructure 'influencers' instead of 'doctors'
 const {influencers} = useContext(AppContext)

 return (
  <div>
    {/* FIX 3: Change heading text */}
    <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My Consultations</p>
    <div>
      {/* FIX 4: Map over influencers (simulating booked consultations) */}
      {influencers?.slice(0, 3).map((item, index) => (
        <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
          <div>
            {/* FIX 5: Update alt text */}
            <img className='w-32 bg-indigo-50' src={item.image} alt={`Influencer ${index + 1}`} />
          </div>
          <div className='flex-1 text-sm text-zinc-600'>
            {/* FIX 6: Use item.name */}
            <p className='text-neutral-800 font-semibold'>{item.name}</p>
            {/* FIX 7: Use item.category */}
            <p> {item.category} </p>
            {/* FIX 8: Use item.contact info (simulating location) */}
            <p className='text-zinc-700 font-medium mt-1'>Location:</p>
            <p className='text-xs'>{item.contact.city}</p>
            <p className='text-xs'>{item.contact.country}</p> 
            <p className='text-xs mt-1'><span className='text-sm text-neutral-700 font-medium'>Date & Time:</span>08,May,2025 | 3:18</p>
          </div>
          <div></div>
          <div className='flex flex-col gap-2 justify-end'>
            <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>Pay online</button>
            {/* FIX 9: Change button text */}
            <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>Cancel Consultation</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};

// FIX 10: Export the new component name
export default MyConsultation;