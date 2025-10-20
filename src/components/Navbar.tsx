export function Navbar() {
  return (
    <nav className="flex flex-col w-screen bg-blue-700 text-white py-8">
      <div className="flex justify-center">LOGO</div>
      <ul className="flex flex-col md:flex-row w-screen justify-between p-32 gap-4">
        <li className="hover:text-blue-200">
          <a href="#">Hem</a>
        </li>
        <li className="hover:text-blue-200">
          <a href="#">Om</a>
        </li>
        <li className="hover:text-blue-200">
          <a href="#">Kontakt</a>
        </li>
      </ul>
    </nav>
  );
}
