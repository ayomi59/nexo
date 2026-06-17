import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function Airtime() {
  const { user, buyAirtime } = useAuth();

  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  if (!user) return <Navigate to="/login" />;

  const handleBuy = () => {
    if (!phone || !amount) {
      setMessageType("error");
      setMessage("Please enter both phone number and amount.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setMessageType("error");
      setMessage("Please enter a valid phone number.");
      return;
    }

    const result = buyAirtime(phoneDigits, amount);

    if (result?.success) {
      setMessageType("success");
      setMessage(result.message);
      setPhone("");
      setAmount("");
    } else {
      setMessageType("error");
      setMessage(result?.message || "Unable to complete airtime purchase.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Buy Airtime
        </h2>

        <p className="mb-4 text-gray-600">
          Wallet Balance: <strong>₦{user.balance}</strong>
        </p>

        <input
          className="w-full border p-3 mb-3 rounded"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="number"
          className="w-full border p-3 mb-3 rounded"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={handleBuy}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
        >
          Buy Airtime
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

export default Airtime;