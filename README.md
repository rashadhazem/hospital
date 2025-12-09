# 🏥 Hospital Management System

A comprehensive React-based web application for managing hospital operations, including patient appointments, doctor profiles, and administrative dashboards.

## 📋 Project Overview

**Hospital Management System** is a full-featured platform designed to streamline hospital operations by providing:
- **Patient Management**: Book and manage medical appointments
- **Doctor Management**: Doctor profiles, availability scheduling, and appointment handling
- **Admin Dashboard**: System statistics, user management, and appointment oversight
- **Real-time Updates**: Instant appointment status changes and notifications

## 🎯 Key Features

### 👥 User Roles
- **Patients**: Book appointments, view booking history, manage their medical appointments
- **Doctors**: Manage patient appointments, update availability, edit professional profiles
- **Admin**: Monitor system statistics, manage users, oversee all appointments

### 🔧 Core Functionality

#### Patient Features
- Browse doctor directory with search and specialty filtering
- Book appointments with doctors
- View and manage personal appointments
- Edit appointment details
- Filter appointments by doctor and day
- Real-time appointment status tracking (Pending ⏳ / Approved ✅ / Rejected ❌)

#### Doctor Features
- Dashboard displaying all patient appointments
- Accept or reject appointment requests
- Edit appointment details
- Update personal profile and specialization
- Set available working days and consultation duration
- View appointment statistics

#### Admin Features
- System-wide statistics dashboard
- User management (doctors and patients)
- Appointment monitoring and management
- Charts and analytics:
  - Bookings per doctor (Bar chart)
  - Appointment status distribution (Doughnut chart)
- Delete users or appointments as needed

## 🛠 Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: 
  - Tailwind CSS 3.4.18
  - Custom CSS
- **Routing**: React Router DOM 7.9.6
- **UI Components**: 
  - React Bootstrap 2.10.10
  - Lucide React (Icons)
- **Charts**: Chart.js 4.5.1 with react-chartjs-2
- **Notifications**: SweetAlert2 11.26.4
- **Language**: JavaScript (JSX)

## 📦 Dependencies

```json
{
  "bootstrap": "^5.3.8",
  "chart.js": "^4.5.1",
  "lucide-react": "^0.556.0",
  "react": "^19.2.0",
  "react-bootstrap": "^2.10.10",
  "react-chartjs-2": "^5.3.1",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.9.6",
  "sweetalert2": "^11.26.4"
}
```

## 📁 Project Structure

```
src/
├── Components/
│   ├── AdminPages/          # Admin dashboard and management
│   ├── DoctorPages/         # Doctor dashboard and profile
│   ├── PatientPages/        # Appointment booking and management
│   ├── Login&SignUp/        # Authentication pages
│   ├── Header/              # Navigation header
│   ├── Footer/              # Footer component
│   ├── WelcomePage/         # Home/landing page
│   └── NotFound/            # 404 page
├── AuthContext.jsx          # Global auth state management
├── ProtectedRoute.jsx       # Route protection logic
├── App.jsx                  # Main app component
├── main.jsx                 # React DOM entry point
└── index.css                # Global styles (Tailwind)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd app1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔐 Authentication

The system uses **localStorage** for session management:
- User credentials stored in `localStorage.User`
- Login validation checks against API data
- Protected routes enforce role-based access
- Automatic logout and redirect for unauthorized access

## 🔌 API Integration

The application uses **MockAPI** for backend simulation:
- **Base URL**: `https://6925752f82b59600d723b47e.mockapi.io/`
- **Endpoints**:
  - `/users` - User management (doctors, patients, admin)
  - `/Appointment` - Appointment CRUD operations

## 🎨 UI/UX Design

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Color Scheme**: Blue gradient theme (primary: #2563eb)
- **Arabic Language Support**: Full RTL support for Arabic UI
- **Smooth Animations**: Transition effects and loading states
- **Accessibility**: Semantic HTML and ARIA labels

## 📊 Key Pages

| Route | Role | Description |
|-------|------|-------------|
| `/` | All | Home/Landing page |
| `/login` | All | Login page |
| `/signup` | All | Registration page |
| `/doctors` | Patient | Browse all doctors |
| `/BookAppointment` | Patient | Book new appointment |
| `/patientAppointments` | Patient | View personal appointments |
| `/DoctorDashboard` | Doctor | Manage appointments |
| `/edit-profile` | Doctor | Update doctor profile |
| `/AdminDashboard` | Admin | System statistics |

## 🔒 Security Features

- Role-based access control (RBAC)
- Protected routes with authentication checks
- Form validation on client and server
- Password encryption (stored in API)
- Session persistence with localStorage

## ⚙️ Configuration

### Tailwind CSS
Configured in `tailwind.config.js`:
- Custom color extensions available
- Responsive breakpoints pre-configured
- PostCSS integration for processing

### Vite Configuration
`vite.config.js` includes:
- React SWC plugin for fast refresh
- HMR support for development

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## 🐛 Known Limitations

- Uses MockAPI (not a real backend)
- Image uploads create object URLs (in-memory only)
- No persistent storage beyond localStorage
- No real payment integration

## 🚧 Future Enhancements

- Real backend database integration
- Email notifications for appointments
- SMS reminders for patients
- Video consultation support
- Prescription management
- Medical records digitization
- Payment gateway integration
- Multi-language support

## 📄 License

This project is part of NTI (National Telecommunication Institute) training program.

## 👨‍💻 Developer

**Name**: Rashad hazem ali
**Created**: 8/12/2025



**نظام إدارة المستشفى** | Hospital Management System | Made with ❤️ using React
