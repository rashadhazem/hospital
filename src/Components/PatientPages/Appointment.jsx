import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
const dayColors = {
  السبت: "bg-yellow-100 text-yellow-800",
  الاحد: "bg-green-100 text-green-800",
  الاتنين: "bg-blue-100 text-blue-800",
  الثلاثاء: "bg-purple-100 text-purple-800",
  الاربعاء: "bg-pink-100 text-pink-800",
  الخميس: "bg-red-100 text-red-800",
};

const MyAppointments = () => {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [filterDay, setFilterDay] = useState("");
  const [filterDoctor, setFilterDoctor] = useState("");

  const localUser = JSON.parse(localStorage.getItem("User"));
  if(localUser.role !== "patient") {
    navigate("/login");
    return null;
  }

  useEffect(() => {
    fetch("https://6925752f82b59600d723b47e.mockapi.io/Appointment")
      .then((res) => res.json())
      .then((data) => {
        const userAppointments = data.filter(
          (a) => a.PatientId === localUser.id
        );
        setAppointments(userAppointments);
        setFilteredAppointments(userAppointments);
      });
  }, []);

  // ---------- حذف ميعاد ----------
  const handleDelete = async (id) => {
    const result = await Swal.fire({
    title: "Delete?",
    text: "هل انت متأكد بحذف هذا المعاد",
    icon: "warning",
    showCancelButton: true,
  });
    if (!result.isConfirmed) return;

    await fetch(
      `https://6925752f82b59600d723b47e.mockapi.io/Appointment/${id}`,
      { method: "DELETE" }
    );
    const updated = appointments.filter((a) => a.id !== id);
    setAppointments(updated);
    applyFilter(filterDay, filterDoctor, updated);
 
  };

  // ---------- تعديل ميعاد ----------
  const openEditModal = (app) => {
    setEditing(app);
    setEditForm({ ...app });
  };

  const closeModal = () => {
    setEditing(null);
    setEditForm({});
  };

  const handleSave = async () => {
    const response = await fetch(
      `https://6925752f82b59600d723b47e.mockapi.io/Appointment/${editing.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      }
    );
    const updated = await response.json();
    const updatedAppointments = appointments.map((a) =>
      a.id === editing.id ? updated : a
    );
    setAppointments(updatedAppointments);
    applyFilter(filterDay, filterDoctor, updatedAppointments);
    closeModal();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  // ---------- فلتر حسب اليوم والطبيب ----------
  const applyFilter = (day, doctor, sourceAppointments = appointments) => {
    let filtered = sourceAppointments;
    if (day) filtered = filtered.filter((a) => a.day === day);
    if (doctor) filtered = filtered.filter((a) => a.DoctorName === doctor);
    setFilteredAppointments(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (name === "day") {
      setFilterDay(value);
      applyFilter(value, filterDoctor);
    } else if (name === "doctor") {
      setFilterDoctor(value);
      applyFilter(filterDay, value);
    }
  };

  // ---------- قائمة الأطباء من المواعيد ----------
  const doctorsList = [
    ...new Set(appointments.map((a) => a.DoctorName)),
  ].sort();

  const daysList = ["السبت", "الأحد", "الأثنين", "الثلاثاء", "الأربعاء", "الخميس"];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">مواعيدى</h1>

      {/* ---------- الفلتر ---------- */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          name="day"
          value={filterDay}
          onChange={handleFilterChange}
          className="border p-2 rounded w-40"
        >
          <option value="">اختار اليوم</option>
          {daysList.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <select
          name="doctor"
          value={filterDoctor}
          onChange={handleFilterChange}
          className="border p-2 rounded w-40"
        >
          <option value="">اختار الطبيب</option>
          {doctorsList.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* ---------- الجدول ---------- */}
      {filteredAppointments.length === 0 ? (
        <p className="text-gray-500">لا توجد مواعيد لهذا الفلتر.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">اليوم</th>
                <th className="px-4 py-2 border">الساعة</th>
                <th className="px-4 py-2 border">الدكتور</th>
                <th className="px-4 py-2 border">الشرح</th>
                <th className="px-4 py-2 border">نوع الكشف</th>
                 <th className="px-4 py-2 border">حالة الحجز</th>
                <th className="px-4 py-2 border">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((app) => (
                <tr key={app.id}>
                  <td
                    className={`px-4 py-2 border font-semibold ${
                      dayColors[app.day] || "bg-gray-100 text-gray-800"
                    } rounded`}
                  >
                    {app.day}
                  </td>
                  <td className="px-4 py-2 border">{app.hour}</td>
                  <td className="px-4 py-2 border">{app.DoctorName}</td>
                  <td className="px-4 py-2 border">{app.explination}</td>
                  <td className="px-4 py-2 border">{app.type}</td>
                   <td className="px-4 py-2 border font-bold">
                    {app.status === "pending" && (
                      <span className="text-yellow-600">في الانتظار ⏳</span>
                    )}
                    {app.status === "approved" && (
                      <span className="text-green-600">تم التأكيد ✅</span>
                    )}
                    {app.status === "rejected" && (
                      <span className="text-red-600">تم الرفض ❌</span>
                    )
                    }  
                    </td>
                  <td className="px-4 py-2 border flex gap-2">
                    <button
                      onClick={() => openEditModal(app)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ---------- Modal تعديل الميعاد ---------- */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-lg relative">
            <h2 className="text-xl font-bold mb-4">تعديل الميعاد</h2>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                name="PatientName"
                value={editForm.PatientName}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="اسم المريض"
              />
              <input
                type="text"
                name="Age"
                value={editForm.Age}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="العمر"
              />
              <input
                type="text"
                name="day"
                value={editForm.day}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="اليوم"
              />
              <input
                type="text"
                name="hour"
                value={editForm.hour}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="الساعة"
              />
              <textarea
                name="explination"
                value={editForm.explination}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="شرح الميعاد"
              />
            </div>
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={handleSave}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
              >
                حفظ
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
              >
                إلغاء
              </button>
            </div>
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
