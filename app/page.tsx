import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import PortfolioHomeClient from "../components/PortfolioHomeClient";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
      <Navigation />
      <main className="flex-1">
        <PortfolioHomeClient />
      </main>
      <Footer />
    </div>
  );
}
