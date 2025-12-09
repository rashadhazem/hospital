import React, { useState ,useEffect} from "react";
import "./style.css";
// import image from "../../../public/log.svg";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import { useContext } from "react";
import Swal from "sweetalert2";
export default function Form() {
  const { setUser } = useContext(AuthContext);
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  timer: 3000,
  showConfirmButton: false,
});

  const navigate = useNavigate();
 useEffect(() => {
    const container = document.querySelector(".container");
    container?.classList.add("page-enter");
  }, []);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role:"",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    role:""
  });

  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle change  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle blur  
  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({ ...prev, [name]: true }));
    handleValidate(name, value);
  };

  // Validation  
  const handleValidate = (field, value) => {
    let newErrors = { ...errors };

    switch (field) {
      case "name":
        newErrors.name =
          value.trim().length < 3
            ? "Name must be at least 3 characters"
            : "";
        break;

      case "email":
        newErrors.email = value.match(
          /^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i
        )
          ? ""
          : "Email is not valid must be in format test@test.com";
        break;

      case "password":
        newErrors.password =
          value.length < 6
            ? "Password must be at least 6 characters"
            : "";
          break;
      case "role":
        if(value !="patient" || value!="doctor") 
          {
            newErrors.role="You must choose on of this role [patient | Doctor]";
          }  
          break;   
      default:
        break;
    }

    setErrors(newErrors);
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  // Check empty fields
  if (!form.name || !form.email || !form.password || !form.role) {
     Toast.fire({
      icon: "error",
      title: "Please fill in all fields.",
    });
    return;
  }

  // Check validation errors
  if (errors.name || errors.email || errors.password) {
     Toast.fire({
      icon: "error",
      title: "Please fix the validation errors before submitting.",
    });
    return;
  }

  setIsSubmitted(true);

  try {
    const response = await fetch(
      "https://6925752f82b59600d723b47e.mockapi.io/users",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();
    console.log("API Response:", data);

     setUser(data);
    if(data.role==="doctor")
      navigate('/DoctorDashboard');
    else if(data.role==="patient"){ 
      navigate('/home');
    }else if(data.role==="admin"){
      navigate("/AdminDashboard");
    }
    else{
      navigate("*");
    }
    setIsSubmitted(false);
  } catch (err) {
    console.error("Error:", err);
    Toast.fire({
      icon: "error",
      title: "Something went wrong. Try again.",
    });
  }
};


  return (
    <>
      <div className="contain sign-up-mode" >
        <div className="forms-container">
          <div className="signin-signup">
            <form action="#" className="sign-up-form" onSubmit={handleSubmit}>
            <h2 className="title">سجل الان معنا</h2>
            <div className="input-field">
              <i className="fas fa-user"></i>
              <input type="text" placeholder="الاسم"
                  name="name"
                 value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
              />
            </div>
            {errors.name && <p className="error">{errors.name}</p>}
            <div className="input-field">
              <i className="fas fa-envelope"></i>
              <input type="email" placeholder="الايميل" 
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {errors.email && <p className="error">{errors.email}</p>}
            <div className="input-field">
              <i className="fas fa-lock"></i>
              <input type="password" placeholder="كلمة السر"
              name="password"
               value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
              />
            </div>
            {errors.password && <p className="error">{errors.password}</p>}
            <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-2">
                  I want to
                </label>
                <select
                  id="role"
                  name="role"
                  className={`block w-full px-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                    errors.role ? 'border-red-300' : 'border-gray-300'
                  }`}
                   value={form.role}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  
                >
                  <option value="">Select your role</option>
                  <option value="patient">patient</option>
                  <option value="doctor">doctor</option>
                </select>
                {errors.role && (
                  <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
                )}
              </div>
              {isSubmitted ? (
              <button type="button" className="btn" disabled>
                جارى التسجيل ...
              </button>
            ) : (
            <input type="submit" className="btn" value="سجل الان" />
            )}  

            <p className="social-text">او قم بالتسجيل من خلال احدى المنصات التالية</p>
            <div className="social-media">
              <a href="#" className="social-icon">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-google"></i>
              </a>
              <a href="#" className="social-icon">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </form>

           
          </div>
        </div>

        <div className="panels-container">
          <div className="panel right-panel">
          <div className="content">
            <h3>لماذا مستشفى الصفا</h3>
            <p>
              مستشفى الصف تمتلك مجموعه متميزة من الداكاترة والتمريض سوف تجد راحتك هناك 
            </p>
            <Link to="/Login">

            <button className="btn transparent" id="sign-in-btn">
                 سجل دخول
            </button>
            </Link>
          </div>
          <img src="./register.svg" className="image" alt="" />
        </div>
        
        </div>
      </div>
    </>
  );
}
