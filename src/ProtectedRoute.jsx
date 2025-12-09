import { Navigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("User"));
  const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  timer: 1000,
  showConfirmButton: false,
});



  if (!user) {
    Toast.fire({
      icon: "error",
      title: "Please Login First!",
    });
    return <Navigate to="/login" />;
  }

  // لو محدد Role معين
  if (role && user.role !== role) {
    return <Navigate to="/home" />;
  }

  return children;
}
