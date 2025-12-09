import React, { useState ,useEffect} from "react";
import "./style.css";
// import image from "../../../public/log.svg";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import { useContext } from "react";
import Swal from "sweetalert2";
export default function Form() {
  const [Data, SetData] = useState([]);
  const { setUser } = useContext(AuthContext);
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  timer: 3000,
  showConfirmButton: false,
});
  const navigate=useNavigate();
  useEffect(() => {
    fetch("https://6925752f82b59600d723b47e.mockapi.io/users")
      .then(res => res.json())
      .then(data => {
        SetData(data);
  
      });
  }, []);
//   const navigate = useNavigate();
useEffect(() => {
    const container = document.querySelector(".container");
    container?.classList.add("page-enter");
  }, []);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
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

      default:
        break;
    }

    setErrors(newErrors);
  };

  // Submit  
  const handleSubmit = (e) => {
  e.preventDefault();

  // Check empty fields
  if (!form.email || !form.password) {
   Toast.fire({
      icon: "error",
      title: "Please fill in all fields ❌",
    });
    return;
  }

  // Check errors
  if (errors.email || errors.password) {
   Toast.fire({
      icon: "error",
      title: "Fix validation errors first ❌",
    });
    return;
  }

  // Find user
  const foundUser = Data.find(
    (u) => u.email === form.email && u.password === form.password
  );

  if (!foundUser) {
   Toast.fire({
      icon: "error",
      title: "Email or password is incorrect ❌",
    });
    return;
  }

  // SUCCESS
   Toast.fire({
      icon: "success",
      title: `Welcome ${foundUser.name} 🎉`,
    });
  console.log("Logged In User:", foundUser);
  setUser(foundUser);
  if(foundUser.role==="doctor")
  {
   navigate("/DoctorDashboard");
  }else if(foundUser.role==="patient"){
    navigate("/home");
  }else if(foundUser.role==="admin"){
    navigate("/AdminDashboard");
  }
  else{
    navigate("*");
  }


};


  return (
    <>
      <div className="contain">
        <div className="forms-container">
          <div className="signin-signup">
            <form className="sign-in-form" onSubmit={handleSubmit}>
              <h2 className="title">سجل دخولك الان </h2>


              {/* EMAIL */}
              <div className="input-field">
                <i className="fas fa-envelope"></i>
                <input
                  type="email"
                  name="email"
                  placeholder="البريد الالكترونى "
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.email && <p className="text-red-600">{errors.email}</p>}

              {/* PASSWORD */}
              <div className="input-field">
                <i className="fas fa-lock"></i>
                <input
                  type="password"
                  name="password"
                  placeholder="كلمة السر"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </div>
              {errors.password && (
                <p className="text-red-600 ">{errors.password}</p>
              )}
              
              <input type="submit" value="سجل دخولك" className="btn solid" />

            </form>

           
          </div>
        </div>

        <div className="panels-container">
          <div className="panel left-panel">
            <div className="content">
              <h3>أهلا بك مجددا</h3>
              <p>
                انضم الى عائلة مستشفى الصفا  واحصل على راحتك
              </p>
            <Link to="/Signup">  <button className="btn transparent" id="sign-up-btn">
              سجل حساب اولا 
            </button>
            </Link>
            </div>
            <img src="./log.svg" className="image" alt="" />
          </div>
        </div>
      </div>
    </>
  );
}
