import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Deposit() {
  const { user, deposit } = useAuth();
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  if (!user) return <Navigate to="/login" />;

  const handleDeposit = () => {
    const value = Number(amount);

    if (!amount || value <= 0) {
      setMessageType("error");
      setMessage("Please enter a valid amount.");
      return;
    }

    const success = deposit(value);

    if (success) {
      setMessageType("success");
      setMessage(`Successfully added ₦${value} to your wallet.`);
      setAmount("");
    } else {
      setMessageType("error");
      setMessage("Unable to deposit funds. Please try again.");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-10">
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center">Deposit Funds</h2>

          <p className="mb-4 text-gray-600">
            Wallet Balance: <strong>₦{user.balance}</strong>
          </p>

          <input
            type="number"
            className="w-full border p-3 mb-3 rounded"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            onClick={handleDeposit}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Deposit
          </button>

          {message && (
            <p
              className={`mt-4 text-center text-sm ${
                messageType === "success"
                  ? "text-green-700"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Deposit;
