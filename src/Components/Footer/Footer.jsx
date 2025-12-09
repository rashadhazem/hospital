import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-800 via-blue-600 to-sky-500  text-white py-10 mt-10">
      <div className="w-full max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 ">

        {/* قسم معلومات النظام */}
        <div>
          <h2 className="text-2xl font-bold mb-4">نظام إدارة المستشفى</h2>
          <p className="text-blue-100 leading-7">
            منصة احترافية لإدارة المستشفيات، الأطباء، المرضى والمواعيد بكل سهولة
            واحترافية. هدفنا توفير تجربة سلسة وسريعة تلائم احتياجات الجميع.
          </p>
        </div>

        
        <div>
          <h3 className="text-xl font-semibold mb-4">روابط مهمة</h3>
          <ul className="space-y-2 text-blue-100">
            <li><a className="hover:text-white transition">الصفحة الرئيسية</a></li>
            <li><a className="hover:text-white transition">المرضى</a></li>
            <li><a className="hover:text-white transition">الأطباء</a></li>
            <li><a className="hover:text-white transition">الحجوزات</a></li>
            <li><a className="hover:text-white transition">التقارير</a></li>
          </ul>
        </div>

        {/* تواصل معنا */}
        <div>
          <h3 className="text-xl font-semibold mb-4">تواصل معنا</h3>

          <ul className="space-y-3 text-blue-100">
            <li className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 11-8 0"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14v7m-4 0h8"/>
              </svg>
              القاهرة - مصر
            </li>

            <li className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M16 2H8a2 2 0 00-2 2v16l6-3 6 3V4a2 2 0 00-2-2z"/>
              </svg>
              info@hospital.com
            </li>

            <li className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M3 5h2l3.6 7.59a1 1 0 00.9.59H19a1 1 0 010 2H9a1 1 0 00-.9.59L7 17H3a1 1 0 010-2h3l1.1-2.41L5 5H3z"/>
              </svg>
              0100 123 4567
            </li>
          </ul>
        </div>
      </div>

      {/* الجزء السفلي */}
      <div className="text-center text-blue-200 mt-10 border-t border-blue-500 pt-4">
        <p>© {new Date().getFullYear()} جميع الحقوق محفوظة - نظام إدارة المستشفى</p>
      </div>
    </footer>
  );
};

export default Footer;
