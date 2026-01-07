export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6">
      <main className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Hello World
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-700 mb-8">
          Welcome to your new landing page. This is where great things begin.
        </p>
        
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
          Get Started
        </button>
      </main>
    </div>
  );
}

