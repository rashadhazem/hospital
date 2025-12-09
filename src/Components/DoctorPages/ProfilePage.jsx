import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function EditDoctorProfile() {
  const navigate = useNavigate();
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  timer: 3000,
  showConfirmButton: false,
});

  const localUser = JSON.parse(localStorage.getItem("User"));

  if (!localUser || localUser.role !== "doctor") {
    navigate("/login");
    return null;
  }

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    specialty: "",
    image: "",
    AvalibleDays: [],
    TimeOfCheck: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // load doctor data into form
    setForm({
      name: localUser.name,
      email: localUser.email,
      password: localUser.password,
      age: localUser.age,
      specialty: localUser.specialty,
      image: localUser.image,
      AvalibleDays: localUser.AvalibleDays || [],
      TimeOfCheck: localUser.TimeOfCheck || "",
    });
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setForm({ ...form, image: URL.createObjectURL(files[0]) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };
  const handleDayChange = (day) => {
    let updatedDays = [...form.AvalibleDays];

    if (updatedDays.includes(day)) {
      updatedDays = updatedDays.filter((d) => d !== day);
    } else {
      updatedDays.push(day);
    }

    setForm({ ...form, AvalibleDays: updatedDays });
  };
  const daysList = [
    "السبت",
    "الأحد",
    "الإثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch(
        `https://6925752f82b59600d723b47e.mockapi.io/users/${localUser.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      localStorage.setItem("User", JSON.stringify({ ...localUser, ...form }));

      Toast.fire({
        icon: "success",
        title: "تم تحديث البيانات بنجاح ✔️",
      });
      navigate("/DoctorDashboard");
    } catch (err) {
      console.error(err);
      Toast.fire({
        icon: "error",
        title: "حدث خطأ أثناء حفظ التعديل",
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
          تعديل بيانات الطبيب
        </h1>

        {/* Doctor Image */}
        <div className="flex justify-center mb-4">
          <img
            src={form.image || "team-1.jpg"}
            alt="doctor"
            className="w-32 h-32 object-cover rounded-full border-4 border-blue-500 shadow-md"
          />
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>

          <div>
            <label className="block mb-1 font-semibold">الاسم</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">البريد الإلكتروني</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              className="w-full p-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">كلمة المرور</label>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              className="w-full p-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">السن</label>
            <input
              name="age"
              value={form.age}
              onChange={handleChange}
              type="number"
              className="w-full p-3 border rounded-lg"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">التخصص</label>
            <input
              name="specialty"
              value={form.specialty}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg"
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold">
              الأيام المتاحة للعمل
            </label>

            <div className="grid grid-cols-2 gap-2">
              {daysList.map((day) => (
                <label
                  key={day}
                  className="flex items-center gap-2 p-2 border rounded-lg"
                >
                  <input
                    type="checkbox"
                    checked={form.AvalibleDays.includes(day)}
                    onChange={() => handleDayChange(day)}
                  />
                  <span>{day}</span>
                </label>
              ))}
            </div>
          </div>

          {/* --------------------------
                ✔ وقت الكشف
          --------------------------- */}
          <div>
            <label className="block mb-1 font-semibold">
              مدة الكشف (بالدقائق)
            </label>
            <input
              name="TimeOfCheck"
              value={form.TimeOfCheck}
              onChange={handleChange}
              type="text"
              placeholder="مثال: 20 "
              className="w-full p-3 border rounded-lg"
            />
          </div>


          <div>
            <label className="block mb-1 font-semibold">صورة جديدة</label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="p-1"
            />
          </div>

          <button
            disabled={loading}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg text-lg hover:bg-blue-700 transition"
          >
            {loading ? "جارٍ الحفظ..." : "حفظ التعديلات"}
          </button>
        </form>
      </div>
    </div>
  );
}
