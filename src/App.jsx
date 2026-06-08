import {Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Airtime from "./pages/Airtime";
import Data from "./pages/Data";
import Bills from "./pages/Bills";

function App(){
  return(
    <Routes>
      <Route path="/" element={<Home/>}/>
       <Route path="login" element={<Login/>}/>
        <Route path="register" element={<Register/>}/>
         <Route path="dashboard" element={<Dashboard/>}/>
         <Route path="airtime" element={<Airtime />} />
         <Route path="data" element={<Data />} />
         <Route path="bill" element={<Bills />} />
    </Routes>
  );
}

export default App;