import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Home from './Pages/Home.jsx';
import Service from './Pages/Service.jsx';
import Work from './Pages/Work.jsx';
import Footer from './component/FooterCode/Footer.jsx';
import Header from './component/HeaderCode/Header.jsx';
import People from './Pages/People.jsx';
import BlogTab from './Pages/blog.jsx';
import Career from './Pages/Career.jsx';
import Trend from './Pages/Trend.jsx';
import Contact from './Pages/Contact.jsx';

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/work" element={<Work />} />
        <Route path="/People" element={<People />} />
        <Route path="/blog" element={<BlogTab />} />
        <Route path="/career" element={<Career />} />
        <Route path="/trend" element={<Trend />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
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
