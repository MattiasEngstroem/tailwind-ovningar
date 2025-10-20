export function Card() {
  return (
    <div className="max-w-sm bg-green-600 text-white rounded-xl shadow-lg">
      <img
        src="/Bilder/kitten.jpg"
        alt="katt"
        className="w-full h-48 object-none"
      />
      <div className="p-4">
        <h2>Kattkort</h2>
        <p>Det här är en söt liten katt.</p>
        <div className="flex justify-center">
          <button className="bg-blue-500 rounded-md hover:bg-blue-800">
            Läs mer
          </button>
        </div>
      </div>
    </div>
  );
}
