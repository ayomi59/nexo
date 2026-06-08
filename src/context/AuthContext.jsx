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
    const updatedUser = {
      ...user,
      balance: user.balance + amount,
      transactions: [
        {
          type: "Deposit",
          amount,
          date: new Date().toLocaleString(),
        },
        ...user.transactions,
      ],
    };

    setUser(updatedUser);
    localStorage.setItem("nexora_user", JSON.stringify(updatedUser));
  };

  const logout = () => {
    localStorage.removeItem("nexora_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, deposit, buyAirtime, buyData, payBill }}>
      {children}
    </AuthContext.Provider>
  );
  const buyAirtime = (phone, amount) => {
  if (!user) return;

  const value = Number(amount);

  if (value <= 0) return;

  if (user.balance < value) {
    alert("Insufficient balance");
    return;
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
};
 const buyData = (network, plan, amount) => {
  if (!user) return;

  const value = Number(amount);

  if (value <= 0) return;

  if (user.balance < value) {
    alert("Insufficient balance");
    return;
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
}; 
const payBill = (service, customerId, amount) => {
  if (!user) return;

  const value = Number(amount);

  if (value <= 0) return;

  if (user.balance < value) {
    alert("Insufficient balance");
    return;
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
};
}

export const useAuth = () => useContext(AuthContext);