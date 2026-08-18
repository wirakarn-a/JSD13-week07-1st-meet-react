export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
        
        {/* Text Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4 md:space-y-6">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            Nintendo Classic Universe
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Welcome to the <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-red-400">
              World of Mario!
            </span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-lg">
            Explore your favorite characters, power-ups, and iconic worlds
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href="#characters"
              className="bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-3 rounded-xl text-center shadow-lg shadow-red-600/30 transition-all hover:scale-105"
            >
              Explore Characters
            </a>
          </div>
        </div>

        {/* Image Banner */}
        <div className="relative flex justify-center items-center">
          <div className="absolute inset-0 bg-red-500/20 blur-3xl rounded-full transform scale-75 md:scale-100"></div>
          <img
            src="https://i.pinimg.com/1200x/5f/83/30/5f833014deb927cda6ce802378980f85.jpg"
            alt="Super Mario Banner"
            className="relative z-10 rounded-2xl shadow-2xl border-2 border-slate-700/50 w-full max-w-sm sm:max-w-md md:max-w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-300"
          />
        </div>

      </div>
    </section>
  );
}