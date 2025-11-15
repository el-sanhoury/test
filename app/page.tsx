import Navbar from "./components/Navbar";
import CardsSection from "./components/CardsSection";
import TableSection from "./components/TableSection";
import TwoCardsSection from "./components/TwoCardsSection";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="bg-[#171f2e]">
      <Navbar />
      <CardsSection />
      <TableSection />
      <TwoCardsSection />
      <Footer />
    </main>
  );
}
