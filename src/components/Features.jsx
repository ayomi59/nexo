function Features() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Why Choose Nexora?
        </h2>

        <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
          Everything you need to manage your digital transactions in one simple platform.
        </p>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Feature 1 */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">⚡ Fast Transactions</h3>
            <p className="text-gray-500">
              Complete airtime, data and bill payments instantly without delay.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">🔒 Secure Platform</h3>
            <p className="text-gray-500">
              Your wallet and transactions are protected with advanced security.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">💳 Wallet System</h3>
            <p className="text-gray-500">
              Fund your wallet and make payments seamlessly anytime.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Features;