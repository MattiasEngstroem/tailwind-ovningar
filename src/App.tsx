import { Navbar } from "./components/Navbar";
import { Card } from "./components/Card";
import { Button } from "./components/Button";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-8 flex flex-col items-center gap-8">
        <Card />
        <div className="flex gap-4">
          <Button label="Primär" variant="primary" />
          <Button label="Sekundär" variant="secondary" />
          <Button label="Fara" variant="danger" />
        </div>
      </main>
    </div>
  );
}

export default App;
