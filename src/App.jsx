import Login from "./Components/Login&SignUp/Login"
import SignUp from "./Components/Login&SignUp/SignUp"
import Nav from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Home from "./Components/WelcomePage/Home";
import Doctors from "./Components/PatientPages/Doctores";
import MyAppointments from "./Components/PatientPages/Appointment";
import Book from "./Components/PatientPages/Book";
import DoctorHome from "./Components/DoctorPages/Home";
import DoctorEditProfile from "./Components/DoctorPages/ProfilePage";
import NotFound from "./Components/NotFound/NotFound"
import { AuthProvider } from "./AuthContext";
import ProtectedRoute from "./ProtectedRoute";
import AdminDashboard from "./Components/AdminPages/Dashboard";

import './App.css'
import { BrowserRouter as Router, Route ,Routes} from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen">
      <AuthProvider>
      <Router>
        <Nav/>

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/doctors" element={<Doctors/>}/>

          {/* Patient Protected Routes */}
          <Route 
            path="/BookAppointment" 
            element={
              <ProtectedRoute role="patient">
                <Book/>
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/patientAppointments" 
            element={
              <ProtectedRoute role="patient">
                <MyAppointments/>
              </ProtectedRoute>
            } 
          />

          {/* Doctor Protected Routes */}
          <Route 
            path="/DoctorDashboard" 
            element={
              <ProtectedRoute role="doctor">
                <DoctorHome/>
              </ProtectedRoute>
            }
          />

          <Route 
            path="/edit-profile" 
            element={
              <ProtectedRoute role="doctor">
                <DoctorEditProfile/>
              </ProtectedRoute>
            }
          />
          <Route path="/AdminDashboard" element=
          {
          <ProtectedRoute role="admin">
          <AdminDashboard/>
          </ProtectedRoute>
          } />

          <Route path="*" element={<NotFound/>} />
        </Routes>
      </Router>

      <Footer/>
      </AuthProvider>
    </div>
  )
}

export default App
