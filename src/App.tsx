import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header.tsx";
import { Footer } from "./components/Footer.tsx";
import { CallbackModal } from "./components/CallbackModal.tsx";
import { ScrollToTop } from "./components/ScrollToTop.tsx";
import { Landing } from "./pages/Landing.tsx";
import { CarDetail } from "./pages/CarDetail.tsx";

export default function App() {
  return (
    <div className="min-h-screen bg-ink">
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/car/:id" element={<CarDetail />} />
        </Routes>
      </main>
      <Footer />
      <CallbackModal />
    </div>
  );
}
