import { useState } from 'react';
import { eventsData } from './data/eventsData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EventModal from './components/EventModal';
import Home from './pages/Home';

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="min-h-screen bg-[#F7F1E5] text-[#211C1A] paper-texture flex flex-col justify-between">
      <Navbar />
      
      <main className="flex-grow">
        <Home events={eventsData} onSelectEvent={setSelectedEvent} />
      </main>

      <Footer />

      {selectedEvent && (
        <EventModal 
          event={selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
        />
      )}
    </div>
  );
}