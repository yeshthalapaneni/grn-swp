import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import WhatIsConsumerism from './pages/WhatIsConsumerism';
import PlannedObsolescence from './pages/PlannedObsolescence';
import FastFashion from './pages/FastFashion';
import Psychology from './pages/Psychology';
import Economics from './pages/Economics';
import Plastic from './pages/Plastic';
import FoodWaste from './pages/FoodWaste';
import EWaste from './pages/EWaste';
import Carbon from './pages/Carbon';
import StatsDashboard from './pages/StatsDashboard';
import Solutions from './pages/Solutions';
import Team from './pages/Team';
import Conclusion from './pages/Conclusion';

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/consumerism/what-is" element={<WhatIsConsumerism />} />
            <Route path="/consumerism/planned-obsolescence" element={<PlannedObsolescence />} />
            <Route path="/consumerism/fast-fashion" element={<FastFashion />} />
            <Route path="/consumerism/psychology" element={<Psychology />} />
            <Route path="/consumerism/economics" element={<Economics />} />
            <Route path="/waste/plastic" element={<Plastic />} />
            <Route path="/waste/food" element={<FoodWaste />} />
            <Route path="/waste/ewaste" element={<EWaste />} />
            <Route path="/waste/carbon" element={<Carbon />} />
            <Route path="/stats" element={<StatsDashboard />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/team" element={<Team />} />
            <Route path="/conclusion" element={<Conclusion />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
