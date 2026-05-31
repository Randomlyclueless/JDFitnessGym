import { Routes, Route } from 'react-router-dom';
import Home  from './pages/Home';
import About from './pages/About';
import Trainers from './pages/Trainers';
import Programs from './pages/Programs';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
function App() {
  return (
    <Routes>
      <Route path="/"      element={<Home />}  />
      <Route path="/about" element={<About />} />
      <Route path="/trainers" element={<Trainers />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
  );
}

export default App;