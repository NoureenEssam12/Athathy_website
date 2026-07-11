// src/App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import Layout from './components/layout/Layout';

// الصفحات الرئيسية
import Home from './components/home/Home';
import Programs from './components/programs/Programs';

// صفحات البرامج
import AwarenessProgram from './components/programs/AwarenessProgram';
import OthersNeedIt from './components/programs/OthersNeedIt';
import BlessedHome from './components/programs/BlessedHome';
import WeAreForHer from './components/programs/WeAreForHer';
import OurFurnitureHistory from './components/programs/OurFurnitureHistory';
import CreativeHands from './components/programs/CreativeHands';

// صفحات "من نحن"
import AboutPage from './components/about/AboutPage';
import BoardOfDirectors from './components/about/BoardOfDirectors';
import Founders from './components/about/Founders';
import GeneralAssembly from './components/about/GeneralAssembly';
import Committees from './components/about/Committees';
import Policies from './components/about/Policies';
import AnnualReports from './components/about/AnnualReports';
import StrategicPlan from './components/about/StrategicPlan';
import OperationalPlan from './components/about/OperationalPlan';
import Awards from './components/about/Awards';

// صفحات المركز الإعلامي
import MediaCenter from './components/media/MediaCenter';
import News from './components/media/News';
import Photos from './components/media/Photos';
import Publications from './components/media/Publications';

// صفحات أخرى
import DonatePage from './components/donate/DonatePage';
import Donate from './components/donate/Donate';
import ContactPage from './components/contact/ContactPage';
import MyRequests from './components/requests/MyRequests';
import Login from './components/auth/Login';

// لوحات التحكم
import AdminDashboard from './components/dashboard/AdminDashboard';
import TeamBoard from './components/dashboard/TeamBoard';

// أدلة الحوكمة
import GovernanceHub from './components/governance/GovernanceHub';

function AppContent() {
  useEffect(() => {
    const lenis = new Lenis({ 
      smooth: true, 
      duration: 1.4,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
    });
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        
        <Route index element={<Home />} />
        <Route path="programs" element={<Programs />} />

        {/* صفحات البرامج */}
        <Route path="awareness-program" element={<AwarenessProgram />} />
        <Route path="others-need-it" element={<OthersNeedIt />} />
        <Route path="blessed-home" element={<BlessedHome />} />
        <Route path="we-are-for-her" element={<WeAreForHer />} />
        <Route path="our-furniture-history" element={<OurFurnitureHistory />} />
        <Route path="creative-hands" element={<CreativeHands />} />

        {/* صفحات من نحن */}
        <Route path="about" element={<AboutPage />} />
        <Route path="board-of-directors" element={<BoardOfDirectors />} />
        <Route path="founders" element={<Founders />} />
        <Route path="general-assembly" element={<GeneralAssembly />} />
        <Route path="committees" element={<Committees />} />
        <Route path="policies" element={<Policies />} />
        <Route path="annual-reports" element={<AnnualReports />} />
        <Route path="strategic-plan" element={<StrategicPlan />} />
        <Route path="operational-plan" element={<OperationalPlan />} />
        <Route path="awards" element={<Awards />} />

        {/* صفحات المركز الإعلامي */}
        <Route path="media-center" element={<MediaCenter />} />
        <Route path="news" element={<News />} />
        <Route path="photos" element={<Photos />} />
        <Route path="publications" element={<Publications />} />

        {/* صفحات أخرى */}
        <Route path="donate" element={<DonatePage />} />
        <Route path="donate-payment" element={<Donate />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="my-requests" element={<MyRequests />} />
        <Route path="login" element={<Login />} />

        {/* لوحات التحكم */}
        <Route path="admin-dashboard" element={<AdminDashboard />} />
        <Route path="team-board" element={<TeamBoard />} />

        {/* أدلة الحوكمة */}
        <Route path="governance" element={<GovernanceHub />} />

      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;