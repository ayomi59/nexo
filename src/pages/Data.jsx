import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function Data() {
  const { user, buyData } = useAuth();

  const [network, setNetwork] = useState("");
  const [plan, setPlan] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  if (!user) return <Navigate to="/login" />;

  const handleBuy = () => {
    if (!network || !plan || !amount) {
      setMessageType("error");
      setMessage("Please select a network, plan, and enter an amount.");
      return;
    }

    const result = buyData(network, plan, amount);

    if (result?.success) {
      setMessageType("success");
      setMessage(result.message);
      setNetwork("");
      setPlan("");
      setAmount("");
    } else {
      setMessageType("error");
      setMessage(result?.message || "Unable to complete data purchase.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Buy Data
        </h2>

        <p className="mb-4 text-gray-600">
          Wallet Balance: <strong>₦{user.balance}</strong>
        </p>

        {/* NETWORK */}
        <select
          className="w-full border p-3 mb-3 rounded"
          value={network}
          onChange={(e) => setNetwork(e.target.value)}
        >
          <option value="">Select Network</option>
          <option value="MTN">MTN</option>
          <option value="Airtel">Airtel</option>
          <option value="Glo">Glo</option>
          <option value="9mobile">9mobile</option>
        </select>

        {/* PLAN */}
        <select
          className="w-full border p-3 mb-3 rounded"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
        >
          <option value="">Select Plan</option>
          <option value="500MB - 30 Days">500MB - ₦300</option>
          <option value="1GB - 30 Days">1GB - ₦500</option>
          <option value="2GB - 30 Days">2GB - ₦1000</option>
          <option value="5GB - 30 Days">5GB - ₦2000</option>
        </select>

        {/* AMOUNT */}
        <input
          type="number"
          className="w-full border p-3 mb-3 rounded"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={handleBuy}
          className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700"
        >
          Buy Data
        </button>

        {message && (
          <p
            className={`mt-4 text-center text-sm ${
              messageType === "success" ? "text-green-700" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

      </div>

    </div>
  );
}

export default Data;