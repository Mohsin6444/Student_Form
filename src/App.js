
import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentLogin from "./screen/home/Studentlogin";
import Tablepage from "./screen/table/Tablepage";
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <BrowserRouter>
    <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
        <Routes>
            <Route path="/" element={<StudentLogin/>} />
            <Route path="/table" element={<Tablepage />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
