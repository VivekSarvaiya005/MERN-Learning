import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./containers/Home";
import DoctorDetails from "./containers/DoctorDetails";
import Footer from "./components/Footer";
import Login from "./containers/Login";

function App() {
  return (
   <>
     <Header/>
     <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/LogIN' element={<Login />} />
      <Route path='/doctor/:id' element={<DoctorDetails />} />
      {/* <Route path='/doctor/:id' element={<DoctorCad/>} /> */}
     </Routes>
     <Footer />
   </>
  );
}

export default App;
