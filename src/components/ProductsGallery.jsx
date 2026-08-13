const characters = [
  { name: "Mario", image: "https://i.pinimg.com/1200x/04/b7/8a/04b78a65a1cf5e45f25ce1936c2b42e5.jpg" },
  { name: "Luigi", image: "https://i.pinimg.com/736x/77/2e/fb/772efb61c691de391e2a15206e25227b.jpg" },
  { name: "Peach", image: "https://i.pinimg.com/736x/4b/6b/28/4b6b288014f1a9902a15fb695be37b85.jpg" },
  { name: "Yoshi", image: "https://i.pinimg.com/736x/9b/2b/22/9b2b22301b7d9cf8fd7360f830a8cb75.jpg" },
  { name: "Blue Toad", image: "https://i.pinimg.com/736x/7e/83/91/7e8391d51b32159f0e77df8dd3b0fece.jpg"},
  { name: "Random", image: "https://i.pinimg.com/736x/15/8b/e2/158be243e8c6e583c7f6fe65c3f03336.jpg" },
];

export default function ProductsGallery() {
  return (
    <section className="grid grid-cols-2 gap-4 px-6 py-6 max-w-md mx-auto w-full">
      {characters.map((char) => (
        <div
          key={char.name}
          className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-center gap-2"
        >
          <img
            src={char.image}
            alt={char.name}
            className="w-20 h-20 object-contain"
          />
          <span className="text-sm font-semibold text-gray-800">
            {char.name}
          </span>
        </div>
      ))}
    </section>
  );
}