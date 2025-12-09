import React ,{useState,useEffect} from 'react';
import { Link } from 'react-router-dom';

const DoctorCard = ({ name, specialty, image ,id}) => (
  <div className="group bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 border border-gray-200 hover:border-blue-200">
    <div className="overflow-hidden h-72">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
    </div>
    <div className="p-8 text-center bg-gradient-to-r from-blue-50 to-white">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
      <p className="text-blue-600 font-medium text-lg">{specialty}</p>
      <Link to="/BookAppointment"
        state={{name:name ,id:id}}
      >
      <button className="mt-6 px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg">
        حجز موعد
      </button>
      </Link>
    </div>
  </div>
);

// --- الصفحة الرئيسية ---
export default function HomePage() {
  const [testData, SetTestData] = useState([]);
  const [DoctorsData, setDoctorsData] = useState([]);
  const [search, setSearch] = useState("");


   const [specialtyFilter, setSpecialtyFilter] = useState("all");
  
  useEffect(() => {
    fetch("https://6925752f82b59600d723b47e.mockapi.io/users")
      .then(res => res.json())
      .then(data => {
        SetTestData(data);
  
        // فلترة الدكاترة
        const onlyDoctors = data.filter(user => user.role === "doctor");
        setDoctorsData(onlyDoctors);
      });
  }, []);
  const filteredDoctors = DoctorsData.filter((d) => {
    const matchSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase());

    const matchSpecialty =
      specialtyFilter === "all" || d.specialty === specialtyFilter;

    return matchSearch && matchSpecialty;
  });

   const specialties = ["all", ...new Set(DoctorsData.map((d) => d.specialty))];



  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white min-h-screen font-sans">
      {/* DOCTORS SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-15 bg-gradient-to-b from-white to-blue-50 rounded-3xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-blue-800 mb-2 inline-flex items-center gap-3">
            <span className="text-5xl">👨‍⚕️</span>
            فريق الأطباء المتميز
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            نخبة من أفضل الأطباء الاستشاريين بخبرات عالية في مختلف التخصصات الطبية
          </p>
        </div>

 <div className="flex flex-col md:flex-row gap-6 mb-12 justify-center">
          
          {/* بحث */}
          <input
            type="text"
            placeholder="🔍 ابحث باسم الطبيب أو التخصص..."
            className="w-full md:w-1/2 px-5 py-3 text-lg border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* فلتر التخصص */}
          <select
            className="w-full md:w-1/3 px-5 py-3 text-lg border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={specialtyFilter}
            onChange={(e) => setSpecialtyFilter(e.target.value)}
          >
            {specialties.map((spec, i) => (
              <option key={i} value={spec}>
                {spec === "all" ? "كل التخصصات" : spec}
              </option>
            ))}
          </select>
        </div>








        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((d) => <DoctorCard key={d.id} {...d} />)
          ) : (
            <p className="text-center text-xl text-gray-500 col-span-3">
              لا يوجد نتائج مطابقة 🔍
            </p>
          )}
        </div>

       
      </section>
    </div>
  );
}