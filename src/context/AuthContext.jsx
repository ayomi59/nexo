import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Load user on refresh
  useEffect(() => {
    const savedUser = localStorage.getItem("nexora_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // REGISTER (with wallet)
  const register = (name, email, password) => {
    const newUser = {
      name,
      email,
      password,
      balance: 0,
      transactions: [],
    };

    localStorage.setItem("nexora_user", JSON.stringify(newUser));
    setUser(newUser);
  };

  // LOGIN
  const login = (email, password) => {
    const savedUser = JSON.parse(localStorage.getItem("nexora_user"));

    if (!savedUser) {
      return { success: false, message: "No user found" };
    }

    if (savedUser.email === email && savedUser.password === password) {
      setUser(savedUser);
      return { success: true };
    }

    return { success: false, message: "Invalid credentials" };
  };

  // DEPOSIT MONEY 💰
  const deposit = (amount) => {
    if (!user) return false;

    const value = Number(amount);
    if (value <= 0) return false;

    const updatedUser = {
      ...user,
      balance: user.balance + value,
      transactions: [
        {
          type: "Deposit",
          amount: value,
          date: new Date().toLocaleString(),
        },
        ...user.transactions,
      ],
    };

    setUser(updatedUser);
    localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
    return true;
  };

  const logout = () => {
    localStorage.removeItem("nexora_user");
    setUser(null);
  };

  const buyAirtime = (phone, amount) => {
    if (!user) return { success: false, message: "You must be logged in." };

    const value = Number(amount);

    if (value <= 0) {
      return { success: false, message: "Enter a valid airtime amount." };
    }

    if (user.balance < value) {
      return { success: false, message: "Insufficient balance." };
    }

    const updatedUser = {
      ...user,
      balance: user.balance - value,
      transactions: [
        {
          type: "Airtime Purchase",
          phone,
          amount: value,
          date: new Date().toLocaleString(),
        },
        ...user.transactions,
      ],
    };

    setUser(updatedUser);
    localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
    return { success: true, message: `Airtime purchase of ₦${value} was successful.` };
  };

  const buyData = (network, plan, amount) => {
    if (!user) return { success: false, message: "You must be logged in." };

    const value = Number(amount);

    if (value <= 0) {
      return { success: false, message: "Enter a valid data amount." };
    }

    if (user.balance < value) {
      return { success: false, message: "Insufficient balance." };
    }

    const updatedUser = {
      ...user,
      balance: user.balance - value,
      transactions: [
        {
          type: "Data Purchase",
          network,
          plan,
          amount: value,
          date: new Date().toLocaleString(),
        },
        ...user.transactions,
      ],
    };

    setUser(updatedUser);
    localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
    return { success: true, message: `Data purchase of ₦${value} was successful.` };
  };

  const payBill = (service, customerId, amount) => {
    if (!user) return { success: false, message: "You must be logged in." };

    const value = Number(amount);

    if (value <= 0) {
      return { success: false, message: "Enter a valid bill amount." };
    }

    if (user.balance < value) {
      return { success: false, message: "Insufficient balance." };
    }

    const updatedUser = {
      ...user,
      balance: user.balance - value,
      transactions: [
        {
          type: "Bill Payment",
          service,
          customerId,
          amount: value,
          date: new Date().toLocaleString(),
        },
        ...user.transactions,
      ],
    };

    setUser(updatedUser);
    localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
    return { success: true, message: `Bill payment of ₦${value} was successful.` };
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, deposit, buyAirtime, buyData, payBill }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);