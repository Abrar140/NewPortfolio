import { BrowserRouter as Router, 
  Routes, Route, useLocation

 } from "react-router-dom";
import NavBar from "./Components/NavBar";
import ContactUs from "./Components/Contactus";
import Homepage from "./Components/Home";
import Skills from "./Components/Skills";
import MyProjects from "./Components/MyProject";
import Introduction from "./Components/Introduction";
import SEO from "./Components/SEO";
import "./App.css"; // Import global styles

const AppRoutes = () => {
  const { pathname } = useLocation();

  return (
    <>
      <SEO pathname={pathname} />
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/introduction" element={<Introduction />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/myprojects" element={<MyProjects />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </main>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
