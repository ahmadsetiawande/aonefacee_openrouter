import Camera from "./components/Camera";
import Footer from "./components/Footer";
import NavHeader from "./components/NavHeader";


export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 py-8" >
      <div className="max-w-2xl mx-auto space-y-8 px-4">
        <NavHeader />
        <Camera />
        <Footer />
      </div>
    </main>
  );
}
