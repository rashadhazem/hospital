import React, { useState,useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Swal from "sweetalert2";


const BookAppointment = () => {
  const navigate = useNavigate();
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [DocData, setDocData] = useState({});
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  timer: 3000,
  showConfirmButton: false,
});
  const location=useLocation();
  const DoctorData=location.state;
   if (!DoctorData) {
    navigate("/doctors");
    return null;
  }
  useEffect(() => {
    // Fetch doctor data based on DoctorId
    fetch(`https://6925752f82b59600d723b47e.mockapi.io/users/${DoctorData.id}`)
      .then((res) => res.json())
      .then((data) => {
        setDocData(data); // Set the fetched doctor data in state
      }).catch((err) => {
        console.error(err);
      })
  }, [DoctorData.id]);
 
  const localUser= JSON.parse(localStorage.getItem("User"));
  if(localUser.role !== "patient") {
    navigate("/login");
    return null;
  }
   const [form, setForm] = useState({
       PatientName: "",
       PatientId:localUser.id,
       Age: "",
       explination: "",
       day:"",
       DoctorId:DoctorData.id,
       DoctorName:DoctorData.name,
       status:"pending",
       type:"",
       hour:"",
     });
     const [errors, setErrors] = useState({
        PatientName: "",
        Age: "",
        explination: "",
        day:"",
        DoctorName:"",
        type:"",
        hour:"",
       });
  const day = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];
  const type = ['كشف عادى', 'أعادة', 'كشف مستعجل'];
const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    setTouched((prev) => ({ ...prev, [name]: true }));
    handleValidate(name, value);
  };


const handleValidate = (field, value) => {
  let newErrors = { ...errors };

  switch (field) {
    case "PatientName":
      newErrors.PatientName = value.trim() ? "" : "الاسم مطلوب";
      break;

    case "Age":
      newErrors.Age = value && !isNaN(value) ? "" : "يرجى إدخال عمر صحيح";
      break;

    case "explination":
      newErrors.explination = value.trim() ? "" : "برجاء إدخال الشرح";
      break;

    case "day":
      newErrors.day = day.includes(value) ? "" : "اختر يوم صحيح";
      break;

    case "DoctorName":
      newErrors.DoctorName = value.trim() ? "" : "اسم الدكتور مطلوب";
      break;

    case "type":
      newErrors.type = type.includes(value) ? "" : "اختر نوع كشف صحيح";
      break;

    case "hour":
      newErrors.hour = value.trim() ? "" : "برجاء تحديد الساعة";
      break;
  }

  setErrors(newErrors);
};




const handleSubmit = async(e) => {
    e.preventDefault();

 if (
      !form.PatientName ||
      !form.Age ||
      !form.explination ||
      !form.day ||
      !form.type ||
      !form.hour
    ) {
      
          Toast.fire({
        icon: "error",
        title: "من فضلك أكمل جميع البيانات"
      });
      return;
    }
    // Check errors  
     if (
      errors.PatientName ||
      errors.Age ||
      errors.explination ||
      errors.day ||
      errors.type ||
      errors.hour
    ) {
     
       Toast.fire({
        icon: "error",
        title: "هناك خطأ فى البيانات"
      });
      return;
    }
    setIsSubmitted(true);
    try {
       
 const allAppointments = await fetch(
      "https://6925752f82b59600d723b47e.mockapi.io/Appointment"
    ).then((res) => res.json());
  console.log("DoctorData => ", DoctorData);
console.log("Available Days => ", DoctorData.AvalibleDays);
    if (!DocData.AvalibleDays.includes(form.day)) {
  Toast.fire({
    icon: "error",
    title: `الدكتور لا يعمل يوم ${form.day} ❌`
  });
  setIsSubmitted(false);
  return;
}
const sessionDuration = Number.parseInt(DoctorData.TimeOfCheck)|| 30; 
const convertTimeToMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};
const selectedStart = convertTimeToMinutes(form.hour);
const selectedEnd = selectedStart + sessionDuration;

const doctorDayAppointments = allAppointments.filter(
  (a) => a.DoctorId === form.DoctorId && a.day === form.day
);

// تحقق من التداخل مع أي كشف آخر
const isConflict = doctorDayAppointments.some((a) => {
  const aStart = convertTimeToMinutes(a.hour);
  const aEnd = aStart + sessionDuration;

  return selectedStart < aEnd && aStart < selectedEnd; // تداخل
});

if (isConflict) {
  Toast.fire({
    icon: "error",
    title: "الدكتور لديه كشف آخر في هذا الميعاد ❌"
  });
  setIsSubmitted(false);
  const lastAppointment = doctorDayAppointments.sort(
  (a, b) => convertTimeToMinutes(b.hour) - convertTimeToMinutes(a.hour)
)[0];

if (lastAppointment) {
  const lastEnd = convertTimeToMinutes(lastAppointment.hour) + sessionDuration;
  const h = Math.floor(lastEnd / 60);
  const m = lastEnd % 60;

  Toast.fire({
    icon: "info",
    title: `آخر كشف للدكتور في يوم ${form.day} ينتهي الساعة ${h}:${m < 10 ? "0" + m : m}`
  });
}

  return;
}
    // const isTaken = allAppointments.some(
    //   (a) =>
    //     a.DoctorId === form.DoctorId &&
    //     a.day === form.day &&
    //     a.hour === form.hour
    // );

    // if (isTaken) {
    //   Toast.fire({
    //     icon: "error",
    //     title: "الدكتور غير متاح في هذا الميعاد، الرجاء اختيار وقت آخر"
    //   })
    //   setIsSubmitted(false);
    //   return;
    // }

      const response = await fetch(
        "https://6925752f82b59600d723b47e.mockapi.io/Appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );
      const data = await response.json();
      console.log("Appointment Saved:", data);

      Toast.fire({
        icon: "success",
        title: "تم الحجز بنجاح 🎉"
      });
      
      navigate("/patientAppointments");
       } catch (error) {
      console.error(error);
      Toast.fire({
        icon: "error",
        title: "حدث خطأ أثناء الحجز"
      });
    }
  };

  return (
    <>
      
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          
          <div className="flex-1 m-6">
            <h1 className="text-3xl font-bold text-center text-gray-900">احجز كشفك الان </h1>
          </div>
        </div>

       
        
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                 اسم المريض
                </label>
                <input
                  type="text"
                  name="PatientName"
                  value={form.PatientName}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="ادخل اسم المريض"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  
                />
                {errors.PatientName && (
                  <p className="mt-1 text-sm text-red-600">{errors.PatientName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                   عمر المريض
                </label>
                <input
                  type="number"
                  name="Age"
                  value={form.Age}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="ادخل عمر المريض"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  
                />
                {errors.Age && (
                  <p className="mt-1 text-sm text-red-600">{errors.Age}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                 اسم الدكتور
                </label>
                <input
                  type="text"
                  name="DoctorName"
                  disabled
                  value={form.DoctorName}
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="ادخل  اسم الدكتور"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  
                />
                {errors.DoctorName && (
                  <p className="mt-1 text-sm text-red-600">{errors.DoctorName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                 نوع الكشف
                </label>
                <select
                 name="type"
                 value={form.type}
                 className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.type ? 'border-red-300' : 'border-gray-300'
                  }`}
                 onChange={handleChange}
                  onBlur={handleBlur}
                 
                >
                  <option value="">اختر نوع الكشف</option>
                  {type.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.type && (
                  <p className="mt-1 text-sm text-red-600">{errors.type}</p>
                )}
              </div>

                 <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                 اليوم
                </label>
                <select
                 name="day"
                 value={form.day}
                 className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.day ? 'border-red-300' : 'border-gray-300'
                  }`}
                 onChange={handleChange}
                  onBlur={handleBlur}
                 
                >
                  <option value="">يوم الكشف</option>
                  {day.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                {errors.day && (
                  <p className="mt-1 text-sm text-red-600">{errors.day}</p>
                )}
              </div>
              <div>
        <label className="block mb-1 font-medium">الساعة</label>
        <input
          type="time"
          name="hour"
          className="w-full border rounded px-3 py-2"
          value={form.hour}
          onChange={handleChange}
        />
        {errors.hour && <p className="text-red-500 text-sm">{errors.hour}</p>}
      </div>

            </div>

            
           
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
            الشكوى
              </label>
              <textarea
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="اشرح شكواك"
                value={form.explination}
                name="explination"
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                الغاء
              </button>
              <button
                type="submit"
                disabled={isSubmitted}
                className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitted ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    جارى الحجز...
                  </>
                ) : (
                  <>
                    
                    حجز 
                  </>
                )}
              </button>
            </div>
          </form>
       
      </div>
    </>
  );
};

export default BookAppointment; 