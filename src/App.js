import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Landing from "./pages/landing";
import { Link } from "react-router-dom";

const root = ReactDOM.createRoot(document.getElementById('root'));

function App() {

  const [uname, setUname] = useState([
    {
      Username: "Dhivya",
      Password: "Dhiv"
    }
  ])

  return (

    < div >
      <BrowserRouter>
        <nav>
          <Link to={"/"}></Link>
        </nav>

        <Routes>
          <Route path="/" element={<Login uname={uname} setUname={setUname}></Login>}></Route>
          <Route path="/signup" element={<Signup uname={uname} setUname={setUname}></Signup>}></Route>
          <Route path="/landing" element={<Landing></Landing>}></Route>
        </Routes>

      </BrowserRouter>
    </div >
  )
}


root.render(<App></App>)

export default App;
