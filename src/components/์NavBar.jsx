import marioImg from "../assets/mario-removebg-preview.png";

export default function NavBar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 shadow-sm">
      <ul className="list-inside flex-1">
        <li>
          <img 
            className="w-32 mx-auto" 
            src={marioImg} alt="Mario" />
        </li>
      </ul>
    </header>
  );
}