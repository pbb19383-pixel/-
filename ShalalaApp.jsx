export default function ShalalaApp() {
  return (
    <div className="min-h-screen bg-gray-100 text-black">
      {/* Header */}
      <header className="bg-blue-700 text-white p-4 flex justify-between items-center shadow-lg">
        <h1 className="text-2xl font-bold">شلالة العذاورة</h1>
        <button className="bg-white text-blue-700 px-4 py-2 rounded-xl font-semibold">
          تسجيل الدخول
        </button>
      </header>

      {/* Hero Section */}
      <section className="p-6 text-center bg-white shadow-md rounded-2xl m-4">
        <h2 className="text-3xl font-bold mb-3">
          منصة التواصل والتسويق المحلية
        </h2>
        <p className="text-gray-600 mb-4">
          انشر منتجاتك، تواصل مع الناس، واعرض خدماتك بسهولة.
        </p>

        <button className="bg-blue-700 text-white px-6 py-3 rounded-2xl text-lg font-semibold hover:scale-105 transition">
          ابدأ الآن
        </button>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-xl font-bold mb-2">منشورات</h3>
          <p className="text-gray-600">
            شارك صورك ومنشوراتك مع الجميع.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-xl font-bold mb-2">متجر</h3>
          <p className="text-gray-600">
            بيع وشراء المنتجات محليًا بسهولة.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-5">
          <h3 className="text-xl font-bold mb-2">دردشة</h3>
          <p className="text-gray-600">
            تواصل مع الأصدقاء والعملاء مباشرة.
          </p>
        </div>
      </section>

      {/* Feed Example */}
      <section className="p-4">
        <div className="bg-white rounded-2xl shadow-md p-5 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-700 rounded-full"></div>
            <div>
              <h4 className="font-bold">محمد</h4>
              <p className="text-sm text-gray-500">منذ 5 دقائق</p>
            </div>
          </div>

          <p className="mb-3">
            مرحبًا بكم في منصة شلالة العذاورة 🚀
          </p>

          <div className="bg-gray-200 h-48 rounded-xl"></div>

          <div className="flex gap-4 mt-4">
            <button className="bg-blue-700 text-white px-4 py-2 rounded-xl">
              إعجاب
            </button>

            <button className="bg-gray-200 px-4 py-2 rounded-xl">
              تعليق
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center p-4 mt-6">
        © 2026 شلالة العذاورة - جميع الحقوق محفوظة
      </footer>
    </div>
  );
}
