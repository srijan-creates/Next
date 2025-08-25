import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import * as Components from "../constants";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [location.hash]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname]);

  return (
    <>
      <Components.Hero />
      <Components.About />
      <Components.Services />
      <Components.CaseStudy />
      <Components.Pricing />
      <Components.Testimonials />
      <Components.Blog />
    </>
  );
};

export default Home;
