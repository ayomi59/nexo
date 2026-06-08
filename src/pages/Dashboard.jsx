import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Link } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState("overview");

  if (!user) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-blue-700 text-white p-6 hidden md:block">

        <h1 className="text-2xl font-bold mb-8">Nexora</h1>

        <nav className="space-y-3">

          <button
            onClick={() => setTab("overview")}
            className="w-full text-left p-2 rounded hover:bg-blue-600"
          >
            Overview
          </button>

          <button
            onClick={() => setTab("wallet")}
            className="w-full text-left p-2 rounded hover:bg-blue-600"
          >
            Wallet
          </button>

          <button
            onClick={() => setTab("transactions")}
            className="w-full text-left p-2 rounded hover:bg-blue-600"
          >
            Transactions
          </button>

        </nav>

        <button
          onClick={logout}
          className="mt-10 w-full bg-red-500 py-2 rounded-lg"
        >
          Logout
        </button>

      </aside>

      {/* MAIN AREA */}
      <main className="flex-1 p-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <div>
            <h2 className="text-2xl font-bold">
              Welcome, {user.name} 👋
            </h2>
            <p className="text-gray-600 text-sm">
              Manage your wallet, airtime, data & bills
            </p>
          </div>

          <div className="text-sm text-gray-500">
            Nexora Dashboard
          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="flex flex-wrap gap-3 mb-6">

          <Link
            to="/airtime"
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Buy Airtime
          </Link>

          <Link
            to="/data"
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            Buy Data
          </Link>

          <Link
            to="/bills"
            className="bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Pay Bills
          </Link>

        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-gray-500">Wallet Balance</h3>
              <p className="text-3xl font-bold text-blue-600">
                ₦{user.balance}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-gray-500">Transactions</h3>
              <p className="text-3xl font-bold text-blue-600">
                {user.transactions.length}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-gray-500">Account Status</h3>
              <p className="text-green-600 font-bold">Active</p>
            </div>

          </div>
        )}

        {/* WALLET TAB */}
        {tab === "wallet" && (
          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Wallet Overview
            </h2>

            <p className="text-gray-600">Current Balance</p>

            <p className="text-4xl font-bold text-blue-600 mt-2">
              ₦{user.balance}
            </p>

          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {tab === "transactions" && (
          <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-4">
              Transaction History
            </h2>

            {user.transactions.length === 0 ? (
              <p className="text-gray-500">No transactions yet</p>
            ) : (
              <div className="space-y-3">

                {user.transactions.map((t, index) => (
                  <div key={index} className="border p-3 rounded">

                    <p className="font-semibold">{t.type}</p>

                    {t.phone && (
                      <p className="text-sm text-gray-500">
                        Phone: {t.phone}
                      </p>
                    )}

                    {t.network && (
                      <p className="text-sm text-gray-500">
                        Network: {t.network}
                      </p>
                    )}

                    {t.plan && (
                      <p className="text-sm text-gray-500">
                        Plan: {t.plan}
                      </p>
                    )}

                    {t.service && (
                      <p className="text-sm text-gray-500">
                        Service: {t.service}
                      </p>
                    )}

                    {t.customerId && (
                      <p className="text-sm text-gray-500">
                        Customer ID: {t.customerId}
                      </p>
                    )}

                    <p className="text-blue-600 font-bold">
                      ₦{t.amount}
                    </p>

                    <p className="text-xs text-gray-400">
                      {t.date}
                    </p>

                  </div>
                ))}

              </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
}

export default Dashboard;