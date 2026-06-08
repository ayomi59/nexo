import Navbar from "../components/Navbar";
import Features from "../components/Features";
import About from "../components/About";
import Stats from "../components/Stats";

function Home() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white min-h-screen flex items-center">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Fast, Secure & Affordable Digital Services
          </h1>

          <p className="text-xl mb-6 text-blue-100">
            Buy Data, Airtime, Pay Bills and Fund Your Wallet Instantly with NEXORA
          </p>

          <div className="flex gap-4 justify-center">
            <button className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
              Get Started
            </button>

            <button className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition">
              Learn More
            </button>
          </div>

        </div>
      </section>

      {/* SECTIONS */}
      <Features />
      <About />
      <Stats />
    </>
  );
}

export default Home;