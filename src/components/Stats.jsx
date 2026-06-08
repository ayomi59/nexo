function Stats() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Trusted by Thousands
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="p-6">
            <h3 className="text-4xl font-bold text-blue-600">10K+</h3>
            <p className="text-gray-500 mt-2">Active Users</p>
          </div>

          <div className="p-6">
            <h3 className="text-4xl font-bold text-blue-600">500K+</h3>
            <p className="text-gray-500 mt-2">Transactions Completed</p>
          </div>

          <div className="p-6">
            <h3 className="text-4xl font-bold text-blue-600">99.9%</h3>
            <p className="text-gray-500 mt-2">Uptime Reliability</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Stats;