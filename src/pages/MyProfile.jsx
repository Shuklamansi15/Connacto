import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Mansi Shukla",
    image: assets.profile_pic,
    email: 'shuklamansi15@gmail.com',
    phone: '9125919516',
    // Corrected typo from 'adress' to 'address'
    address: { 
      line1: "57th cross, Richmond",
      line2: "Circle, Church Road, London"
    },
    gender: "Female",
    dob: '2002-10-10'
  })

  const [isEdit, setIsEdit] = useState(false)

  return (
    <div className='max-w-xl mx-auto p-6 bg-white shadow-xl rounded-2xl my-10 border border-gray-100'>
      
      {/* Profile Header */}
      <div className='flex flex-col items-start gap-4 pb-6 border-b border-gray-200 mb-6'>
        
        {/* Profile Picture */}
        <div className='relative group'>
          <img 
            className='w-28 h-28 object-cover rounded-full border-4 border-white shadow-md' 
            src={userData.image} 
            alt="Profile Avatar"
          />
          {isEdit && (
            <div className='absolute inset-0 w-28 h-28 rounded-full bg-black/30 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity'>
              <img className='w-6 opacity-80' src={assets.upload_icon} alt="Upload" />
            </div>
          )}
        </div>

        {/* User Name (Edit/Display) */}
        {
          isEdit
            ? <input 
                className='bg-white text-3xl font-bold text-gray-900 border-b-2 border-primary focus:border-blue-500 focus:outline-none max-w-xs transition duration-300' 
                type='text' 
                value={userData.name} 
                onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))}
              />
            : <p className='font-bold text-3xl text-gray-800'>{userData.name}</p>
        }
      </div>

      {/* --- Contact Information --- */}
      <div className='mb-8'>
        <p className='text-sm font-semibold text-primary uppercase tracking-wider mb-4 border-l-4 border-primary pl-2'>
          CONTACT INFORMATION
        </p>
        <div className='grid grid-cols-[120px_1fr] gap-y-3 gap-x-4 text-sm'>
          
          {/* Email */}
          <p className='font-medium text-gray-600'>Email:</p>
          <p className='text-blue-600 font-medium'>{userData.email}</p>
          
          {/* Phone */}
          <p className='font-medium text-gray-600'>Phone:</p>
          {
            isEdit
              ? <input 
                  className='bg-gray-50 border border-gray-300 rounded-lg p-2 max-w-52 text-gray-700 focus:ring-primary focus:border-primary transition duration-300' 
                  type='text' 
                  value={userData.phone} 
                  onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                />
              : <p className='text-gray-700'>{userData.phone}</p>
          }
          
          {/* Address */}
          <p className='font-medium text-gray-600 self-start'>Address:</p>
          {
            isEdit
              ? <div className='flex flex-col gap-2'>
                  <input 
                    className='bg-gray-50 border border-gray-300 rounded-lg p-2 text-gray-700 focus:ring-primary focus:border-primary transition duration-300' 
                    onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} 
                    value={userData.address.line1} 
                    type="text" 
                    placeholder="Address Line 1"
                  />
                  <input 
                    className='bg-gray-50 border border-gray-300 rounded-lg p-2 text-gray-700 focus:ring-primary focus:border-primary transition duration-300' 
                    onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} 
                    value={userData.address.line2} 
                    type="text" 
                    placeholder="Address Line 2"
                  />
                </div>
              : <p className='text-gray-500'>
                  {userData.address.line1}
                  <br />
                  {userData.address.line2}
                </p>
          }
        </div>
      </div>

      {/* --- Basic Information --- */}
      <div className='mb-10'>
        <p className='text-sm font-semibold text-primary uppercase tracking-wider mb-4 border-l-4 border-primary pl-2'>
          BASIC INFORMATION
        </p>
        <div className='grid grid-cols-[120px_1fr] gap-y-3 gap-x-4 text-sm'>
          
          {/* Gender */}
          <p className='font-medium text-gray-600'>Gender:</p>
          {
            isEdit
              ? <select 
                  className='max-w-28 bg-gray-50 border border-gray-300 rounded-lg p-2 text-gray-700 focus:ring-primary focus:border-primary transition duration-300' 
                  onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} 
                  value={userData.gender}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              : <p className='text-gray-700'>{userData.gender}</p>
          }
          
          {/* Birthday */}
          <p className='font-medium text-gray-600'>Birthday:</p>
          {
            isEdit 
              ? <input 
                  className='max-w-36 bg-gray-50 border border-gray-300 rounded-lg p-2 text-gray-700 focus:ring-primary focus:border-primary transition duration-300' 
                  type='date' 
                  onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} 
                  value={userData.dob}
                />
              : <p className='text-gray-700'>{userData.dob}</p>
          }
        </div>
      </div>

      {/* --- Action Button --- */}
      <div className='text-center'>
        {
          isEdit 
            ? <button 
                className='bg-primary text-white px-10 py-3 rounded-full font-semibold shadow-lg shadow-primary/30 hover:bg-blue-600 transition-all duration-300 transform hover:scale-105' 
                onClick={() => setIsEdit(false)}
              >
                💾 Save Changes
              </button>
            : <button 
                className='border border-primary text-primary px-10 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-105' 
                onClick={() => setIsEdit(true)}
              >
                ✏️ Edit Profile
              </button>
        }
      </div>
    </div>
  )
}

export default MyProfile