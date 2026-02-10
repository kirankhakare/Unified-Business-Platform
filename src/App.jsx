import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./comman/layout/MainLayout";

import Home from "./comman/pages/Home";
import About from "./comman/pages/About";
import Services from "./comman/pages/Services";
import Contact from "./comman/pages/Contact";
import FarmProductPage from "./comman/pages/FarmProductPage";
import ResortsPage from "./comman/pages/ResortPage";
import EventsPage from "./comman/pages/EventPage";
function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/farmProductPage" element={<FarmProductPage />} />
          <Route path="/resortPage" element={<ResortsPage/>}/>
          <Route path="/eventPage" element={<EventsPage/>}/>
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
