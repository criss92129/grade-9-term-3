import { HashRouter, Routes, Route } from "react-router";
import Math from "./subjects/Math/Math";
import ESP from "./subjects/ESP/ESP";
import Filipino from "./subjects/Filipino/Filipino";
import TLE from "./subjects/TLE/TLE";
import AP from "./subjects/AP/AP";
import MAPEH from "./subjects/MAPEH/MAPEH";
import Robotics from "./subjects/Robotics/Robotics";
import Science from "./subjects/Science/Science";
import English from "./subjects/English/English";
import Nav from "./components/Nav";
import NavProvider from "./components/NavProvider";
import "./App.css";

function App() {
  return (
    <>
      <title>Term 3</title>

      <HashRouter>
        <NavProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/math" element={<Math />} />
            <Route path="/esp" element={<ESP />} />
            <Route path="/filipino" element={<Filipino />} />
            <Route path="/tle" element={<TLE />} />
            <Route path="/ap" element={<AP />} />
            <Route path="/mapeh" element={<MAPEH />} />
            <Route path="/robotics" element={<Robotics />} />
            <Route path="/science" element={<Science />} />
            <Route path="/english" element={<English />} />
          </Routes>
        </NavProvider>
      </HashRouter>
    </>
  );

  function Home() {
    return (
      <>
        <title>Home Page</title>
        <Nav page="home" />
        <main>
          <div id="header">
              <h1>Grade 9 - Term 3</h1>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                <path d="M6,19H9V13h6v6h3V10L12,5.5L6,10v9ZM4,21V9l8-6l8,6V21H13V15H11v6H4Zm8-8.75Z"/>
              </svg>
          </div>
          <p>Made by: Criss Larsen C. Cayanan | IX - Newton</p>
        </main>
      </>
    );
  }
}

export default App;