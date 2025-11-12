import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../contex/AppContext';
import { assets } from '../assets/assets';
import RelatedInfluencers from '../components/RelatedInfluencers'; 

// Define custom color variables 
const PRIMARY_COLOR_CLASS = 'bg-[#1999d5]';
const PRIMARY_TEXT_CLASS = 'text-[#1999d5]';
const PRIMARY_HOVER_CLASS = 'hover:bg-[#1580b0]'; 
const ACCENT_BG_CLASS = 'bg-[#1999d5]/10'; 

// Component for scheduling card 
const SchedulingCard = ({ title, icon, description, rate }) => (
    <div className='flex flex-col items-center p-6 border border-gray-300 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer bg-white'>
        
        {/* Icon container uses the accent color */}
        <div className={`w-14 h-14 flex items-center justify-center ${ACCENT_BG_CLASS} rounded-full mb-4 transition-colors duration-300`}>
            <span className={`text-3xl ${PRIMARY_TEXT_CLASS}`}>{icon}</span>
        </div>
        
        <h4 className='text-xl font-extrabold text-gray-800 mb-1'>{title}</h4>
        <p className='text-sm text-gray-600 text-center mb-5 h-10 overflow-hidden'>{description}</p>
        
        <p className='text-lg font-extrabold text-green-600 mb-4'>
            {rate}
        </p>
        
        {/* Button uses the primary color */}
        <button className={`${PRIMARY_COLOR_CLASS} text-white text-base font-semibold px-10 py-2.5 rounded-full ${PRIMARY_HOVER_CLASS} transition-colors shadow-lg hover:shadow-xl shadow-[#1999d5]/40`}>
            Book Now
        </button>
    </div>
);


const Consultation = () => {

const {infId} = useParams();
const {influencers, currencySymbol} = useContext(AppContext);
const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const [infInfo,setInfInfo] = useState(null);
const [infSlots,setInfSlots] = useState([]);
const [SlotIndex,setSlotIndex] = useState(0);
const [slotTime,setSlotTime] = useState('');

const fetchInfInfo = async()=>{
  const infInfo = influencers.find(inf=> inf._id === infId);
  setInfInfo(infInfo);
};

const getAvailableSlots = async () => {
  setInfSlots([]);
  let today = new Date();

  for(let i = 0; i < 7; i++){
    let currentDate = new Date(today);
    currentDate.setDate(today.getDate() + i);

    let endTime = new Date();
    endTime.setDate(today.getDate() + i);
    endTime.setHours(21, 0, 0, 0); 

    if(today.getDate()=== currentDate.getDate()){
      currentDate.setHours(currentDate.getHours()> 10 ? currentDate.getHours() + 1 : 10);
      currentDate.setMinutes(currentDate.getMinutes()> 30 ? 30 : 0);
    }
    else{
      currentDate.setHours(10);
      currentDate.setMinutes(0);
    }

    let timeSlots = [];
    while(currentDate < endTime){
      let formattedTime = currentDate.toLocaleTimeString([],{hour: '2-digit', minute: '2-digit'});
      timeSlots.push({
        datetime: new Date(currentDate),
        time: formattedTime
      });
      currentDate.setMinutes(currentDate.getMinutes() + 30);
    }
    setInfSlots(prev => ([...prev, timeSlots]));
  }
};

useEffect(()=>{
    fetchInfInfo();
},[influencers,infId]);

useEffect(()=>{
    getAvailableSlots();
},[infInfo]);


  return infInfo && (
    <div className='pb-10 pt-10 bg-gray-50/50 min-h-screen'> {/* Slightly gray background for contrast */}
      
      <div className='max-w-6xl mx-auto px-4'>
        
        {/* === MAIN LAYOUT: Profile (Left) & Booking/Scheduling (Right) === */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          
          {/* === COLUMN 1: Profile Details === */}
          <div className='lg:col-span-1 pt-10'>
            <div className='bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-4'>
              
              {/* Profile Image */}
              <div className='mb-6 -mt-20'>
                <img 
                  className='w-full aspect-square rounded-2xl shadow-2xl border-4 border-white object-cover transform transition-transform duration-300 hover:scale-[1.01]' 
                  src={infInfo.image} 
                  alt={infInfo.name}
                />
              </div>

              {/* Header */}
              <p className='flex items-center gap-3 text-3xl font-extrabold text-gray-900 mb-1'>
                {infInfo.name}
                <img className='w-6 h-6' src={assets.verified_icon} alt="Verified"></img>
              </p>
              
              {/* Category & Platform */}
              <div className='flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4'>
                <p className={`font-bold ${PRIMARY_TEXT_CLASS}`}>{infInfo.category}</p>
                <span className='w-1 h-1 bg-gray-400 rounded-full'></span>
                <p className='font-medium'>{infInfo.platform}</p>
                <button className={`py-0.5 px-3 border border-[#1999d5] ${ACCENT_BG_CLASS} text-xs rounded-full ${PRIMARY_TEXT_CLASS} font-semibold transition-transform`}>
                  {infInfo.followers} Followers
                </button>
              </div>

              {/* Social Media Icons (Fixed asset keys) */}
              <div className='flex gap-4 mb-4 pt-4 border-t border-gray-100'>
                {/* Corrected asset key usage, ensured 'tiktok' is linked */}
                {['twitter', 'instagram', 'tiktok', 'youtube', 'snapchat'].map(platform => (
                    <a 
                        key={platform}
                        href={`https://${platform}.com/${platform === 'tiktok' || platform === 'youtube' ? '@' : ''}${infInfo.name}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className='transform transition-transform hover:scale-110 opacity-70 hover:opacity-100'
                    >
                        {/* Assumes assets are correctly named, e.g., assets.twitter */}
                        <img className='w-5' src={assets[platform]} alt={platform.charAt(0).toUpperCase() + platform.slice(1)}/> 
                    </a>
                ))}
              </div>

              {/* Influencer about */}
              <div className='mt-4 p-4 border border-gray-200 rounded-lg bg-gray-50'>
                <p className='flex items-center gap-2 text-base font-bold text-gray-800 mb-2'>
                  About 
                  <img className='w-4' src={assets.info_icon} alt="Info"></img>
                </p>
                <p className='text-sm text-gray-700 leading-relaxed'>{infInfo.about}</p>
              </div>

            </div>
          </div>
          
          {/* --- COLUMN 2: Scheduling & Booking --- */}
          <div className='lg:col-span-2'>

            {/* Consultation Cards */}
            <div className='mb-12'>
                <h3 className='text-2xl font-extrabold text-gray-900 mb-6 border-b pb-2'>Choose a Session Type</h3>
                <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
                    <SchedulingCard
                        title="Video Consultation"
                        icon="📹"
                        description="30-min private video call for real-time interaction and deep discussion."
                        rate={`${currencySymbol}${infInfo.rate}/hr`}
                    />
                    <SchedulingCard
                        title="Phone Call"
                        icon="📞"
                        description="20-min direct audio consultation for quick advice and focused strategy."
                        rate={`${currencySymbol}${Math.round(infInfo.rate * 0.75)}/session`}
                    />
                    <SchedulingCard
                        title="Priority Chat"
                        icon="💬"
                        description="48-hour access to a private chat channel for Q&A and follow-up."
                        rate={`${currencySymbol}${Math.round(infInfo.rate * 0.4)}/day`}
                    />
                </div>
            </div>

            {/* Slot Picker */}
            <div className='bg-white p-8 rounded-2xl border border-gray-200 shadow-xl'>
                <p className='text-2xl font-bold text-gray-800 mb-5 border-b pb-3'>1. Select Date & Time</p>
                
                {/* Date Slots */}
                <div className='flex gap-4 items-center w-full overflow-x-scroll pb-4 scrollbar-hide'>
                    {
                        infSlots.length > 0 && infSlots.map((item,index) => (
                        <div
                            key={index}
                            className={`text-center py-3 px-4 min-w-[70px] rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-[1.05] ${SlotIndex === index ? `${PRIMARY_COLOR_CLASS} text-white shadow-lg shadow-[#1999d5]/50` : 'border border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                            onClick={() => setSlotIndex(index)}
                        >
                            <p className='text-xs font-semibold'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                            <p className='text-lg font-extrabold'>{item[0] && item[0].datetime.getDate()}</p>
                        </div>
                        ))
                    }
                </div>

                {/* Time Slots */}
                <p className='text-xl font-bold text-gray-800 mt-8 mb-4'>Available Times ({infSlots[SlotIndex]?.length || 0} slots)</p>
                <div className='flex flex-wrap gap-3 w-full pb-4 max-h-48 overflow-y-auto'>
                    {infSlots.length && infSlots[SlotIndex].map((item,index)=>(
                        <p 
                            onClick={()=>setSlotTime(item.time)} 
                            className={`text-sm font-medium flex-shrink-0 px-5 py-2 rounded-full cursor-pointer transition-colors duration-200 border ${
                                item.time === slotTime
                                ? `${PRIMARY_COLOR_CLASS} text-white shadow-md border-[#1999d5]`
                                : 'text-gray-700 border-gray-300 hover:bg-gray-200 hover:text-gray-900'
                            }`} 
                            key={index}
                        >
                            {item.time.toLowerCase()}
                        </p>
                    ))}
                </div>
                
                <div className='mt-10 pt-5 border-t border-gray-200'>
                    <p className='text-2xl font-bold text-gray-800 mb-4'>2. Finalize Booking</p>
                    
                    {/* Final Slot Summary */}
                    <div className='flex items-center justify-between p-4 bg-gray-50 border-2 border-gray-200 rounded-xl shadow-inner'>
                        <p className='text-sm font-medium text-gray-700'>Selected Slot:</p>
                        <p className='text-lg font-extrabold text-gray-900'>
                            {slotTime ? `${daysOfWeek[infSlots[SlotIndex][0].datetime.getDay()]}, ${infSlots[SlotIndex][0].datetime.getDate()} @ ${slotTime}` : 'Awaiting Time Selection'}
                        </p>
                    </div>
                    
                    <button 
                        disabled={!slotTime}
                        className={`mt-6 w-full text-white text-xl font-extrabold px-14 py-4 rounded-xl transition-all duration-300 transform ${
                            slotTime 
                                ? 'bg-green-600 hover:bg-green-700 shadow-xl shadow-green-500/50 hover:scale-[1.01]' 
                                : 'bg-[#1999d5] cursor-not-allowed shadow-none'
                        }`}
                    >
                        {slotTime ? `Secure Consultation (${currencySymbol}${infInfo.rate})` : 'Select Time to Secure Booking'}
                    </button>
                </div>
            </div>

            {/* Related Influencers */}
            <div className='mt-16'>
                <RelatedInfluencers infId={infId} category={infInfo.category} /> 
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Consultation;