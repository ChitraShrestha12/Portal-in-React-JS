// App.jsx
import React, { lazy, Suspense } from "react";
import Header from "./Components/Header";
import HomePage from "./Pages/HomePage";
import ContactPage from "./Pages/ContactPage";
import { Route, Routes } from "react-router";
import AboutPage from "./Pages/AboutPage";

function App() {
  return (
    <>
      <Header />
      <Suspense fallback={<h1>Loading...</h1>}>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage/>} />
          <Route path="contact" element={<ContactPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
