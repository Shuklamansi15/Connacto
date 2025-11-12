import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../contex/AppContext'
import { useNavigate } from 'react-router-dom'

// CHANGE 1 & 2: Rename component and props
const RelatedInfluencers = ({ category, infId }) => { 
    // CHANGE 3: Destructure 'influencers'
    const { influencers } = useContext(AppContext) 
    const navigate = useNavigate()

    // CHANGE 4: Rename state variable
    const [relInf, setRelInf] = useState([]) 

    useEffect(() => {
        // CHANGE 5: Update data source and condition check
        if (influencers.length > 0 && category) {
            // CHANGE 6: Update filtering logic to use 'category' and 'infId'
            const influencersData = influencers.filter((inf) => inf.category === category && inf._id !== infId)
            // CHANGE 7: Set the new state
            setRelInf(influencersData)
        }
    }, [influencers, category, infId]) // CHANGE 8: Update dependency array

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
            {/* CHANGE 9: Update Heading */}
            <h1 className='text-3xl font-medium'>Other Influencers in {category || 'This Category'}</h1>
            {/* CHANGE 10: Update descriptive text */}
            <p className='sm:w-1/3 text-center text-sm'>Discover other popular content creators specializing in the same field.</p>
            <div className='w-full grid [grid-template-columns:repeat(auto-fill,minmax(175px,1fr))] grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {/* CHANGE 11: Iterate over 'relInf' */}
                {relInf.slice(0, 5).map((item, index) => (
                    // CHANGE 12: Update routing path to /consultation/
                    <div onClick={() =>{ navigate(`/consultation/${item._id}`); scrollTo(0,0)}} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500' key={index}>
                        <img className='bg-blue-50' src={item.image} alt={item.name}></img>
                        <div className='p-4'>
                            <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                                <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
                            </div>
                            <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                            {/* CHANGE 13: Display item.category */}
                            <p className='text-gray-600 text-sm'>{item.category}</p>
                        </div>
                    </div>
                ))}
            </div>
            {/* CHANGE 14: Update 'More' button routing path */}
            <button onClick={() => { navigate('/influencers'); scrollTo(0, 0) }} className='bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10'>View All Influencers</button>
        </div>
    )
}

// CHANGE 15: Export new component name
export default RelatedInfluencers