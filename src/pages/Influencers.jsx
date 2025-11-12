import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../contex/AppContext'
// Import categoryData to map through the available categories
import { categoryData } from '../assets/assets'; 

// FIX 1: Rename the component
const Influencers = () => {

// FIX 2: Change speciality to category
const { category } = useParams()
// FIX 3: Change filterDoc to filterInf
const [filterInf,setFilterInf] = useState([])
const [showFilter,setshowFilter] = useState(false)

const navigate = useNavigate()

// FIX 4: Change doctors to influencers
const {influencers} = useContext(AppContext)

// FIX 5: Update filtering logic and names
const applyfilter = ()=>{
  if(category){
    // Filter by 'category'
    setFilterInf(influencers.filter(inf=> inf.category === category))

  }
  else{
    setFilterInf(influencers)
  }
}

useEffect(()=>{
// FIX 6: Use updated dependency
applyfilter()
},[influencers, category])

  return (
    <div>
      {/* FIX 7: Update descriptive text */}
      <p className='text-gray-600'>Browse through content creators by category.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        <button className={`py-1 px-3  bg-[#1999d5] rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-[#1999d5] text-white' : ''}`} onClick={()=> setshowFilter(prev => !prev)}>Categories</button>
        <div className={`flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          
          {/* Dynamically generate category links */}
          {
            categoryData.map((cat, index) => (
              <p 
                key={index}
                // FIX 8: Update navigation to use '/influencers' and 'category'
                onClick={() => navigate(`/influencers/${category === cat.category ? '' : cat.category}`)}
                className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:translate-y-[-10px] transition-all hover:bg-blue-100 duration-500 ${category === cat.category ? "bg-indigo-100 text-black":""}`}
              >
                {cat.category}
              </p>
            ))
          }

        </div>
        <div className='w-full grid [grid-template-columns:repeat(auto-fill,minmax(175px,1fr))] grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
          {
            // FIX 9: Map over filterInf
              filterInf.map((item,index)=>(
                // FIX 10: Update routing to /consultation/
                <div onClick={()=>navigate(`/consultation/${item._id}`)} className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 ' key={index}>
                    <img className='bg-blue-50' src={item.image} alt={item.name}></img>
                    <div className='p-4'>
                    <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                        <p className='w-2 h-2 bg-green-500 rounded-full'></p><p>Available</p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium'>{item.name}</p>
                    {/* FIX 11: Use item.category */}
                    <p className='text-gray-600 text-sm'>{item.category}</p>
                    </div>
                </div>
            ))
          }
        </div>
      </div>

    </div>
  )
}

// FIX 12: Export the new component name
export default Influencers