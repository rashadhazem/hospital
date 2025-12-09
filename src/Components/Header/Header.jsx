import React, { useEffect, useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { AuthContext } from "../../AuthContext";
import { useContext } from "react";
const Header = () => {
  const navigate = useNavigate();
   const { user, setUser } = useContext(AuthContext);


  
 
  // تسجيل الخروج
  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  // روابط حسب نوع المستخدم
  const doctorLinks = [
    { name: "لوحة التحكم", to: "/DoctorDashboard" },
    { name: "تعديل الملف الشخصي", to: "/edit-profile" },
  ];
  const adminLinks = [
    { name: "لوحة التحكم", to: "/AdminDashboard" },
    { name: "الرئيسية", to: "/home" },
  ];

  const patientLinks = [
    { name: "حجوزاتى", to: "/patientAppointments" },
    { name: "الأطباء", to: "/doctors" },
  ];

  const guestLinks = [
    { name: "الرئيسية", to: "/" },
    { name: "تسجيل الدخول", to: "/login" },
  ];

  // تحديد الروابط المناسبة
  let navLinks = guestLinks;
  if (user?.role === "doctor") navLinks = doctorLinks;
  if (user?.role === "patient") navLinks = patientLinks;
  if (user?.role === "admin") navLinks = adminLinks;

  return (
    <header className=" mb-30 bg-gradient-to-r from-blue-800 via-blue-600 to-sky-500 text-white shadow-lg sticky top-0 z-50">
      <div className=" mx-auto px-4 py-30  h-16 flex justify-around items-center">

        {/* الشعار */}
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 7v10M4 7h16M7 7v10m0 0h7M7 7h7"
            ></path>
          </svg>
          <span className="text-2xl font-bold tracking-wide">
           مستشفى الصفا
          </span>
        </div>

        {/* الروابط حسب نوع المستخدم */}
        <nav className="hidden md:flex gap-6 text-lg">
          {navLinks.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              className="hover:text-blue-200 transition duration-300"
            >
              {item.name}
            </Link>
          ))}
        </nav>

       
        {user ? (
          <button
            onClick={handleLogout}
            className="bg-white text-blue-600 px-5 py-2 rounded-full font-semibold hover:bg-blue-50 transition duration-300 shadow-md"
          >
            تسجيل الخروج
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-white text-blue-600 px-5 py-2 rounded-full font-semibold hover:bg-blue-50 transition duration-300 shadow-md"
          >
            تسجيل الدخول
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
