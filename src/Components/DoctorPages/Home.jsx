import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [filters, setFilters] = useState({ day: "" });
  const [editData, setEditData] = useState(null);
  const navigate = useNavigate();
  

  // الطبيب المسجل
  const localUser = JSON.parse(localStorage.getItem("User"));

  if (!localUser || localUser.role !== "doctor") {
    navigate("/login");
    return null;
  }

  // تحميل مواعيد الطبيب فقط
  useEffect(() => {
    fetch("https://6925752f82b59600d723b47e.mockapi.io/Appointment")
      .then((res) => res.json())
      .then((data) => {
        const doctorAppointments = data.filter(
          (a) => a.DoctorId === localUser.id
        );
        setAppointments(doctorAppointments);
      });
  }, []);
 const updateStatus = async (id, newStatus) => {
    await fetch(
      `https://6925752f82b59600d723b47e.mockapi.io/Appointment/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      }
    );
     setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: newStatus } : a
      )
    );
  };
  // حذف الموعد
  const deleteAppointment = async (id) => {
    const result = await Swal.fire({
    title: "حذف",
    text: "هل انت متأكد من حذف هذا الحجز",
    icon: "warning",
    showCancelButton: true,
  });
    if (!result.isConfirmed) return;

    await fetch(
      `https://6925752f82b59600d723b47e.mockapi.io/Appointment/${id}`,
      { method: "DELETE" }
    );

    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  // تطبيق الفلتر (اليوم فقط)
  const filtered = appointments.filter((app) => {
    return filters.day === "" || app.day === filters.day;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          لوحة التحكم - د/ {localUser.name}
        </h1>

        <button
          onClick={() => navigate("/edit-profile")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          تعديل بياناتي
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-4">
        <select
          className="border p-2 rounded-lg w-40"
          value={filters.day}
          onChange={(e) => setFilters({ day: e.target.value })}
        >
          <option value="">كل الأيام</option>
          <option value="السبت">السبت</option>
          <option value="الأحد">الأحد</option>
          <option value="الإثنين">الإثنين</option>
          <option value="الثلاثاء">الثلاثاء</option>
          <option value="الأربعاء">الأربعاء</option>
          <option value="الخميس">الخميس</option>
          <option value="الجمعة">الجمعة</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
                <th className="p-3">اسم المريض</th>
                <th className="p-3">العمر</th>
                <th className="p-3">نوع الكشف</th>
                <th className="p-3">اليوم</th>
                <th className="p-3">الساعة</th>
                <th className="p-3">الشرح</th>
                <th className="p-3">الحالة</th>
                <th className="p-3 text-center">إجراءات</th>
              </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  لا توجد مواعيد
                </td>
              </tr>
            ) : (
              filtered.map((app) => (
                <tr key={app.id} className="border-b">
                   <td className="p-3">{app.PatientName}</td>
          <td className="p-3">{app.Age}</td>
          <td className="p-3">{app.type}</td>
          <td className="p-3">{app.day}</td>
          <td className="p-3">{app.hour}</td>
          <td className="p-3">{app.explination}</td>
           <td className="p-3 font-bold">
                    {app.status === "pending" && (
                      <span className="text-yellow-600">في الانتظار ⏳</span>
                    )}
                    {app.status === "approved" && (
                      <span className="text-green-600">مقبول ✔</span>
                    )}
                    {app.status === "rejected" && (
                      <span className="text-red-600">مرفوض ✖</span>
                    )}
                  </td>
                  <td className="p-3 text-center">
                    {app.status === "pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(app.id, "approved")}
                          className="px-3 py-1 bg-green-600 text-white rounded-lg mx-1 hover:bg-green-700"
                        >
                          قبول ✔
                        </button>

                        <button
                          onClick={() => updateStatus(app.id, "rejected")}
                          className="px-3 py-1 bg-yellow-600 text-white rounded-lg mx-1 hover:bg-yellow-700"
                        >
                          رفض ✖
                        </button>
                      </>
                    )}
                   
                    <button
                      onClick={() => deleteAppointment(app.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-lg mx-1 hover:bg-red-700"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editData && (
        <EditModal
          editData={editData}
          setEditData={setEditData}
          setAppointments={setAppointments}
        />
      )}
    </div>
  );
}

/* ---------------------------
      Edit Modal
---------------------------- */
function EditModal({ editData, setEditData, setAppointments }) {
  const [form, setForm] = useState(editData);

  const saveChanges = () => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === form.id ? form : a))
    );
    setEditData(null);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">

        <h2 className="text-2xl font-bold mb-4">تعديل الميعاد</h2>

        {/* اليوم */}
        <label className="block mb-2">اليوم:</label>
        <select
          className="w-full border p-2 rounded mb-3"
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
        >
          <option>السبت</option>
          <option>الأحد</option>
          <option>الإثنين</option>
          <option>الثلاثاء</option>
          <option>الأربعاء</option>
          <option>الخميس</option>
          <option>الجمعة</option>
        </select>

        {/* الوقت */}
        <label className="block mb-2">الساعة:</label>
        <input
          className="w-full border p-2 rounded mb-3"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
        />

        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => setEditData(null)}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
          >
            إلغاء
          </button>

          <button
            onClick={saveChanges}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            حفظ
          </button>
        </div>

      </div>
    </div>
  );
}
