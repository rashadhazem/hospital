import React from 'react';
import {useState,useEffect} from 'react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    icon: '🏥',
    title: 'الرعاية الحرجة والطوارئ',
    description: 'استقبال الحالات الطارئة على مدار الساعة (24/7) بأحدث التجهيزات.',
  },
  {
    icon: '🔬',
    title: 'خدمات المختبرات والتحاليل',
    description: 'أدق التحاليل الطبية الشاملة ونتائج سريعة وموثوقة.',
  },
  {
    icon: '🩺',
    title: 'التصوير والأشعة',
    description: 'أشعة مقطعية ورنين مغناطيسي وأشعة سينية متقدمة.',
  },
  {
    icon: '💊',
    title: 'صيدلية متكاملة',
    description: 'توفير كافة الأدوية والمستلزمات الطبية اللازمة للمرضى.',
  },
];

const ServiceCard = ({ icon, title, description }) => (
  <div className="group bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-blue-100 text-center hover:border-blue-200">
    <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
      <span className="text-4xl">{icon}</span>
    </div>
    <h3 className="text-2xl font-bold mb-4 text-blue-700 tracking-wide">{title}</h3>
    <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
  </div>
);

const DoctorCard = ({ name, specialty, image ,id}) => (
  <div className="group bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 border border-gray-200 hover:border-blue-200">
    <div className="overflow-hidden h-72">
      <img 
        src={image ||"./team-1.jpg"} 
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


export default function HomePage() {
 const [testData, SetTestData] = useState([]);
const [DoctorsData, setDoctorsData] = useState([]);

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
    
    
  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white min-h-screen font-sans">
      <section className="relative w-full bg-gradient-to-r from-blue-800 via-blue-600 to-sky-500 text-white md:py-20 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative  flex flex-col md:flex-row items-center  justify-between gap-6 md:max-w-7xl mx-auto">
          <div className="flex-1 text-center md:text-right space-y-8">
            <h1 className="text-2xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-2xl">
              نظام إدارة المستشفى
              <span className="block text-3xl md:text-4xl font-normal text-blue-100 mt-4">
                رعاية متكاملة. ثقة مطلقة.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              منصة ذكية متكاملة لإدارة المرضى، الأطباء، المواعيد، والتقارير بشكل احترافي وآمن.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end mt-8">
              <Link to="/login">
              <button className="px-12 py-4 bg-white text-blue-600 font-bold rounded-full shadow-xl hover:bg-blue-50 hover:shadow-2xl transition-all duration-300 text-lg transform hover:-translate-y-1">
                ابدأ الآن
              </button>
              </Link>
              <Link to="https://rashadhazem.github.io/RashadPortfolio">
              <button className="px-12 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all duration-300 text-lg">
                تواصل معنا
              </button>
              </Link> 
            </div>
          </div>

          <div className="flex-1  hidden lg:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-sky-400 rounded-2xl blur-xl opacity-50"></div>
              <img
                src="./about.jpg"
                alt="hospital system"
                className="relative w-96 rounded-2xl shadow-2xl transform rotate-3 border-8 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto  max-w-7xl">
        <div className="h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
      </div>

    
      <section className="max-w-7xl  mx-auto px-6 md:px-12 lg:px-24 py-16 bg-gradient-to-br from-white via-blue-50 to-white rounded-3xl shadow-xl border border-blue-100">
        <div className="text-center mb-16 ">
          <h2 className="text-4xl font-extrabold text-blue-800 mb-4 inline-flex items-center gap-3">
            <span className="text-5xl">🏥</span>
            نبذة عن المستشفى
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            نقدم رعاية صحية استثنائية تجمع بين الخبرة الطبية والتقنية الحديثة
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <div className="bg-gradient-to-r from-blue-600 to-sky-500 text-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4">رؤيتنا</h3>
              <p className="text-blue-100 leading-relaxed text-lg">
                أن نكون الوجهة الأولى للرعاية الصحية المتميزة في المنطقة، من خلال تقديم خدمات طبية متكاملة تعتمد على أحدث التقنيات وأعلى معايير الجودة.
              </p>
            </div>
            
            <div className="space-y-6 text-gray-700 text-xl leading-loose">
              <p className="flex items-start gap-3">
                <span className="text-blue-500 text-2xl">✓</span>
                مؤسسة طبية رائدة ملتزمة بتقديم أعلى مستويات الرعاية الصحية وفق أحدث المعايير العالمية.
              </p>
              <p className="flex items-start gap-3">
                <span className="text-blue-500 text-2xl">✓</span>
                نضم نخبة من أفضل الأطباء الاستشاريين ذوي الخبرة العالية في مختلف التخصصات.
              </p>
              <p className="flex items-start gap-3">
                <span className="text-blue-500 text-2xl">✓</span>
                نوفر أحدث التقنيات التشخيصية والعلاجية لضمان أفضل النتائج لمرضانا.
              </p>
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-sky-400 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
              <img
                src="./carousel-1.jpg"
                alt="hospital entrance"
                className="relative w-full rounded-2xl shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="my-3 mx-auto max-w-7xl">
        <div className="h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
      </div>

     
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-extrabold text-blue-800 mb-4 inline-flex items-center gap-3">
            
            خدماتنا الطبية المتكاملة
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            نقدم مجموعة شاملة من الخدمات الطبية المتقدمة لتلبية جميع احتياجات المرضى
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </section>

      <div className="my-5 mx-auto max-w-7xl">
        <div className="h-1 bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
      </div>

     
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DoctorsData.slice(0, 6).map((d) => (
            <DoctorCard key={d.id} {...d} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/doctors">
          <button className="px-12 py-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg">
            عرض جميع الأطباء
          </button>
          </Link>
        </div>
      </section>
    </div>
  );
}