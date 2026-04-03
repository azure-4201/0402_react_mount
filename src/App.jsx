import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeView from "./assets/views/HomeView";
import AboutView from "./assets/views/AboutView";
import SiteView from "./assets/views/SiteView";
import link from "./assets/utils/link";
import lenis from "./assets/utils/lenis";

const App = () => {
  useEffect(() => {
    link();
    lenis();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/about" element={<AboutView />} />
        <Route path="/site" element={<SiteView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
