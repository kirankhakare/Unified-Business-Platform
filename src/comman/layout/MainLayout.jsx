import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] px-6 py-8">
        {children}
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
