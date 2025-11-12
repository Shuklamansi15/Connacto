import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../contex/AppContext'

// Component renamed to reflect the new content
const TopInfluencers = () => {

    const navigate = useNavigate()
    // CHANGE 1: Destructure 'influencers' instead of 'doctors'
    const {influencers} = useContext(AppContext)

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
        {/* CHANGE 2: Update the Heading text */}
        <h1 className='text-3xl font-medium'>Top Influencers to Book</h1>
        {/* CHANGE 3: Update the paragraph text */}
        <p className='sm:w-1/3 text-center text-sm'>Discover our curated list of trusted content creators and book a consultation.</p>
        <div className='w-full grid [grid-template-columns:repeat(auto-fill,minmax(175px,1fr))] grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            {/* CHANGE 4: Iterate over 'influencers' and update routing/content */}
            {influencers.slice(0,10).map((item,index)=>(
                // CHANGE 5: Update the routing path from /appointment/ to /consultation/ (or similar)
                <div onClick={() =>{ navigate(`/consultation/${item._id}`); scrollTo(0,0)}} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 ' key={index}>
                    {/* The image component already uses bg-blue-50, which matches the required background */}
                    <img className='bg-blue-50' src={item.image} alt={item.name}></img>
                    <div className='p-4'>
                    <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                        {/* Status remains 'Available' which works for consultations */}
                        <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                    {/* CHANGE 6: Use 'category' instead of 'speciality' */}
                    <p className='text-gray-600 text-sm'>{item.category}</p>
                    </div>
                </div>
            ))}
        </div>
        {/* CHANGE 7: Update the 'More' button routing path */}
        <button onClick={()=>{navigate('/influencers'); scrollTo(0,0)}} className='bg-[#1999d5] text-white px-12 py-3 rounded-full mt-10 hover:translate-y-[-10px] transition-all duration-500'>More</button>
    </div>
  )
}

// Component export name changed
export default TopInfluencers