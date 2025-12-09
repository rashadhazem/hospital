import React, { useEffect, useState } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Trash2,
  Users,
  Stethoscope,
  BarChart3,
  Calendar,
} from "lucide-react";

import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const USERS_API = "https://6925752f82b59600d723b47e.mockapi.io/users";
const BOOKINGS_API = "https://6925752f82b59600d723b47e.mockapi.io/Appointment";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // ================= LOAD ALL DATA ==================
  useEffect(() => {
    async function load() {
      const usersRes = await fetch(USERS_API);
      const usersData = await usersRes.json();

      const bookingsRes = await fetch(BOOKINGS_API);
      const bookingsData = await bookingsRes.json();

      setUsers(usersData);
      setBookings(bookingsData);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <h1 className="text-center py-20">Loading...</h1>;

  // =============== USERS STATS =================
  const totalUsers = users.length;
  const totalDoctors = users.filter((u) => u.role === "doctor").length;
  const totalPatients = users.filter((u) => u.role === "patient").length;

  // =============== BOOKINGS STATS =================
  const totalBookings = bookings.length;

  const bookingsPerDoctor = {};
  bookings.forEach((b) => {
    bookingsPerDoctor[b.DoctorName] =
      (bookingsPerDoctor[b.DoctorName] || 0) + 1;
  });

  const topDoctor = Object.entries(bookingsPerDoctor).length
    ? Object.entries(bookingsPerDoctor).reduce((a, b) =>
        a[1] > b[1] ? a : b
      )
    : ["No Data", 0];

  const days = {};
  bookings.forEach((b) => {
    days[b.day] = (days[b.day] || 0) + 1;
  });

  const topDay = Object.entries(days).length
    ? Object.entries(days).reduce((a, b) => (a[1] > b[1] ? a : b))
    : ["No Data", 0];

  // =============== CHART DATA ==================
  const barData = {
    labels: Object.keys(bookingsPerDoctor),
    datasets: [
      {
        label: "عدد الحجوزات لكل دكتور",
        data: Object.values(bookingsPerDoctor),
        backgroundColor: "rgba(37, 99, 235, 0.6)",
      },
    ],
  };

  const doughnutData = {
    labels: ["Pending", "Approved", "Canceled"],
    datasets: [
      {
        data: [
          bookings.filter((b) => b.status === "pending").length,
          bookings.filter((b) => b.status === "approved").length,
          bookings.filter((b) => b.status === "canceled").length,
        ],
        backgroundColor: ["#facc15", "#10b981", "#ef4444"],
      },
    ],
  };

  // ================= DELETE FUNCTIONS ==================
  const deleteUser = async (id) => {
    await fetch(`${USERS_API}/${id}`, { method: "DELETE" });
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const deleteBooking = async (id) => {
    await fetch(`${BOOKINGS_API}/${id}`, { method: "DELETE" });
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* ============== CARDS ============== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <Card title="Users" value={totalUsers} icon={<Users />} color="blue" />
        <Card title="Doctors" value={totalDoctors} icon={<Stethoscope />} color="green" />
        <Card title="Patients" value={totalPatients} icon={<Users />} color="purple" />
        <Card title="Appointments" value={totalBookings} icon={<Calendar />} color="orange" />

        <Card title="Top Doctor" value={topDoctor[0]} icon={<BarChart3 />} color="red" />
        <Card title="Busiest Day" value={topDay[0]} icon={<Calendar />} color="gray" />
      </div>

      {/* ================= CHARTS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Bookings per Doctor</h2>
          <Bar data={barData} />
        </div>

        <div className="bg-white p-4 shadow rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Appointments Status</h2>
          <Doughnut data={doughnutData} />
        </div>
      </div>

      {/* ============== USERS TABLE ============== */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Users</h2>
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3 text-center">Delete</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ============== BOOKINGS TABLE ============== */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Appointments</h2>
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="w-full">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-3">Patient</th>
              <th className="p-3">Doctor</th>
              <th className="p-3">Day</th>
              <th className="p-3">Hour</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-center">Delete</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b">
                <td className="p-3">{b.PatientName}</td>
                <td className="p-3">{b.DoctorName}</td>
                <td className="p-3">{b.day}</td>
                <td className="p-3">{b.hour}</td>
                <td className="p-3">{b.status}</td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

// ======================= CARD COMPONENT =======================
function Card({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    purple: "bg-purple-600",
    orange: "bg-orange-600",
    red: "bg-red-600",
    gray: "bg-gray-600",
  };

  return (
    <div className={`p-6 rounded-xl text-white shadow ${colors[color]}`}>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg">{title}</h3>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className="text-4xl opacity-70">{icon}</div>
      </div>
    </div>
  );
}
