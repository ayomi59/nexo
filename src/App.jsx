import {Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Airtime from "./pages/Airtime";
import Data from "./pages/Data";
import Bills from "./pages/Bills";
import Deposit from "./pages/Deposit";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";

function App(){
  return(
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="login" element={<Login/>}/>
      <Route path="register" element={<Register/>}/>
      <Route
        path="dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="airtime"
        element={
          <PrivateRoute>
            <Airtime />
          </PrivateRoute>
        }
      />
      <Route
        path="data"
        element={
          <PrivateRoute>
            <Data />
          </PrivateRoute>
        }
      />
      <Route
        path="bills"
        element={
          <PrivateRoute>
            <Bills />
          </PrivateRoute>
        }
      />
      <Route
        path="deposit"
        element={
          <PrivateRoute>
            <Deposit />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;