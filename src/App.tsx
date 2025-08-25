import './App.css';
import { Routes, Route } from 'react-router-dom';
import * as Components from "./constants";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Components.Navbar />
      <Components.ResponsiveNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<Components.About />} />
        <Route path="/services" element={<Components.Services />} />
        <Route path="/case-study" element={<Components.CaseStudy />} />
        <Route path="/pricing" element={<Components.Pricing />} />
        <Route path="/testimonials" element={<Components.Testimonials />} />
        <Route path="/blog" element={<Components.Blog />} />
        <Route path="/popular-services" element={<Components.PopularServices />} />
        <Route path="/blog-details" element={<Components.BlogDetails/>}/>
        <Route path="*" element={<Components.PageNotFound/>}/>
        <Route path="/contact" element={<Components.Contact/>}/>

      </Routes>

      <Components.Footer/>
    </>
  );
}

export default App;