import { HashRouter, Routes, Route } from "react-router";
import Nav from "./components/Nav";
import "./App.css";

function App() {
  return (
    <>
      <title>Term 3</title>

      <HashRouter>
        <Routes>
          <Route path="/" element={<><Nav page="home" /><main>Home Page</main></>} />
          <Route path="/math" element={<><Nav page="math" /><main>Math</main></>} />
          <Route path="/esp" element={<><Nav page="esp" /><main>ESP</main></>} />
          <Route path="/filipino" element={<><Nav page="filipino" /><main>Filipino</main></>} />
          <Route path="/tle" element={<><Nav page="tle" /><main>TLE</main></>} />
          <Route path="/ap" element={<><Nav page="ap" /><main>AP</main></>} />
          <Route path="/mapeh" element={<><Nav page="mapeh" /><main>MAPEH</main></>} />
          <Route path="/robotics" element={<><Nav page="robotics" /><main>Robotics</main></>} />
          <Route path="/science" element={<><Nav page="science" /><main>Science</main></>} />
          <Route path="/english" element={<><Nav page="english" /><main>English<p></p></main></>} />
        </Routes>
      </HashRouter>
    </>
  )
}

export default App;
