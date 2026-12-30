import { HashRouter, Routes, Route } from "react-router";
import Nav from "./components/Nav";
import "./App.css";

function App() {
  return (
    <>
      <title>Term 3</title>

      <HashRouter>
        <Routes>
          <Route path="/" element={<><Nav /><main>Home Page</main></>} />
          <Route path="/math" element={<><Nav /><main>Math</main></>} />
          <Route path="/esp" element={<><Nav /><main>ESP</main></>} />
          <Route path="/filipino" element={<><Nav /><main>Filipino</main></>} />
          <Route path="/tle" element={<><Nav /><main>TLE</main></>} />
          <Route path="/ap" element={<><Nav /><main>AP</main></>} />
          <Route path="/mapeh" element={<><Nav /><main>MAPEH</main></>} />
          <Route path="/robotics" element={<><Nav /><main>Robotics</main></>} />
          <Route path="/science" element={<><Nav /><main>Science</main></>} />
          <Route path="/english" element={<><Nav /><main>English</main></>} />
        </Routes>
      </HashRouter>
    </>
  )
}

export default App;
