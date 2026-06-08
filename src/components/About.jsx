function About() {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Text Side */}
        <div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About Nexora
          </h2>

          <p className="text-gray-600 mb-4">
            Nexora is a modern digital platform designed to make everyday transactions
            simple, fast, and secure. From airtime purchases to bill payments,
            everything is handled in one seamless system.
          </p>

          <p className="text-gray-600 mb-6">
            Our mission is to empower users with reliable financial tools that work
            anytime, anywhere without stress or delays.
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>

        {/* Visual Box */}
        <div className="bg-blue-600 text-white rounded-xl p-10 text-center shadow-lg">
          <h3 className="text-2xl font-bold mb-2">Built for Speed</h3>
          <p>
            Optimized infrastructure for instant transactions and smooth user experience.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;