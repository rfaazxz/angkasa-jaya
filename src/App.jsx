import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import { Routes, Route } from "react-router-dom";
import DestinationDetail from "./pages/DestinationDetail";
import Statistics from "./components/Statistics";
import Shareholders from "./components/Shareholders";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Services />
              <Statistics />
              <Shareholders />
              <Destinations />
              <Footer />
            </>
          }
        />
        <Route path="/destination/:name" element={<DestinationDetail />} />
      </Routes>
    </>
  );
}

export default App;
