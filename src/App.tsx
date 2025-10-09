import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DoodleBackground from './components/DoodleBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import EventsPage from './pages/EventsPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white relative overflow-hidden">
        <DoodleBackground />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<EventsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
