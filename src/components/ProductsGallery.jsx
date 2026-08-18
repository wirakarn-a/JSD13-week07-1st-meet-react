const characters = [
  { name: "Mario", role: "Hero", image: "https://i.pinimg.com/1200x/04/b7/8a/04b78a65a1cf5e45f25ce1936c2b42e5.jpg" },
  { name: "Luigi", role: "Sidekick", image: "https://i.pinimg.com/736x/77/2e/fb/772efb61c691de391e2a15206e25227b.jpg" },
  { name: "Peach", role: "Princess", image: "https://i.pinimg.com/736x/4b/6b/28/4b6b288014f1a9902a15fb695be37b85.jpg" },
  { name: "Yoshi", role: "Companion", image: "https://i.pinimg.com/736x/9b/2b/22/9b2b22301b7d9cf8fd7360f830a8cb75.jpg" },
  { name: "Blue Toad", role: "Helper", image: "https://i.pinimg.com/736x/7e/83/91/7e8391d51b32159f0e77df8dd3b0fece.jpg" },
  { name: "Random", role: "Mystery", image: "https://i.pinimg.com/736x/15/8b/e2/158be243e8c6e583c7f6fe65c3f03336.jpg" },
];

export default function ProductsGallery() {
  return (
    <section id="characters" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      
      {/* Section Header */}
      <div className="text-center space-y-2 mb-8 md:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
          Character Gallery
        </h2>
      </div>

      {/* Grid Breakpoints:
          - Phone (Default): grid-cols-1 sm:grid-cols-2 (1-2 columns)
          - Tablet (md): md:grid-cols-3 (3 columns)
          - Desktop (lg/xl): lg:grid-cols-3 xl:grid-cols-6 (6 columns)
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
        {characters.map((char) => (
          <div
            key={char.name}
            className="group bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-2xl p-4 flex flex-col items-center justify-between text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-red-500/10"
          >
            <div className="relative w-full aspect-square flex items-center justify-center p-2 rounded-xl bg-slate-900/50 mb-3 group-hover:scale-105 transition-transform duration-300">
              <img
                src={char.image}
                alt={char.name}
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>
            
            <div className="w-full space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-red-400 transition-colors">
                {char.name}
              </h3>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700 text-slate-300">
                {char.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}