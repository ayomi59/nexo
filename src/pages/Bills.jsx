import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function Bills() {
  const { user, payBill } = useAuth();

  const [service, setService] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  if (!user) return <Navigate to="/login" />;

  const handlePay = () => {
    if (!service || !customerId || !amount) {
      setMessageType("error");
      setMessage("Please select a service and enter both customer ID and amount.");
      return;
    }

    const result = payBill(service, customerId, amount);

    if (result?.success) {
      setMessageType("success");
      setMessage(result.message);
      setService("");
      setCustomerId("");
      setAmount("");
    } else {
      setMessageType("error");
      setMessage(result?.message || "Unable to complete bill payment.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Pay Bills
        </h2>

        <p className="mb-4 text-gray-600">
          Wallet Balance: <strong>₦{user.balance}</strong>
        </p>

        {/* SERVICE */}
        <select
          className="w-full border p-3 mb-3 rounded"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">Select Service</option>
          <option value="Electricity (NEPA)">Electricity (NEPA)</option>
          <option value="DSTV">DSTV</option>
          <option value="GOTV">GOTV</option>
          <option value="Internet">Internet</option>
        </select>

        {/* CUSTOMER ID */}
        <input
          className="w-full border p-3 mb-3 rounded"
          placeholder="Customer / Meter / Smartcard ID"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        />

        {/* AMOUNT */}
        <input
          type="number"
          className="w-full border p-3 mb-3 rounded"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button
          onClick={handlePay}
          className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700"
        >
          Pay Bill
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

export default Bills;