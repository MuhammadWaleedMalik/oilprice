import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Privacy from './pages/Privacy';
import Blog from './pages/Blog';
import Cookies from './pages/Cookies';
import Terms from './pages/Terms';

import FAQs from './pages/Faqs';


import Join from './pages/Services/JoinChurches';
import Donate from './pages/Services/Donate';
import Pledges from './pages/Services/Pledges';
import ManageEvents from './pages/Services/ManageEvents';
import Pricing from './pages/Pricing';
import LivePage from './pages/LivePage';
import DevelopersPage from './pages/Developers';




function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
                <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                
                <Route path="/blogs" element={<Blog />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/docs" element={<Blog />} />
                <Route path="/developers" element={<DevelopersPage />} />
               
                <Route path="/live-data" element={<LivePage/>} />
             
               
                
                
               
               
                <Route path="/faqs" element={<FAQs />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookies" element={<Cookies />} />
                <Route path="/pricing" element={<Pricing />} />
               
                
               
               
                <Route path="/join-churches" element={ <ProtectedRoute> <Join/> </ProtectedRoute>} />
                <Route path="/donate" element={ <ProtectedRoute> <Donate/> </ProtectedRoute>} />
                <Route path="/pledges" element={ <ProtectedRoute> <Pledges/> </ProtectedRoute>} />
                <Route path="/manage-events" element={ <ProtectedRoute> <ManageEvents/> </ProtectedRoute>} />
               
             
               
               
               
    




            
                

                </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;