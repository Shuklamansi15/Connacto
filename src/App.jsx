import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';       
import MyProfile from './pages/MyProfile'; 
// FIX 1: Rename the import variable to match the file name 
import MyConsultation from './pages/MyConsultation'; 
// FIX 2: Rename the import variable to match the file name
import Consultation from './pages/Consultation';
import Login from './pages/Login';         
import About from './pages/About';        
import Contact from './pages/Contact';    
// FIX 3: Rename the import variable to match the file name
import Influencers from './pages/Influencers';   
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        
        {/* FIX 4: Update path from /doctors to /influencers and use Influencers component */}
        <Route path='/influencers' element={<Influencers />} />
        
        {/* FIX 5: Update path from /doctors/:speciality to /influencers/:category and use Influencers component */}
        <Route path='/influencers/:category' element={<Influencers />} />
        
        <Route path='/MyProfile' element={<MyProfile />} />
        
        {/* FIX 6: Update path from /MyAppointment to /MyConsultation and use MyConsultation component */}
        <Route path='/MyConsultation' element={<MyConsultation />} />
        
        {/* FIX 7: Update path from /Appointment/:docId to /Consultation/:infId and use Consultation component */}
        <Route path='/Consultation/:infId' element={<Consultation />} />
        
        <Route path='/Login' element={<Login />} />
        <Route path='/About' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer/>
    </div>
  );
};

export default App;