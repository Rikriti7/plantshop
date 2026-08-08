import { createContext, useEffect, useState } from "react";


export const OrderContext = createContext();

function OrderProvider({ children }) {
  // Load saved orders from localStorage
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Save orders whenever they change
  useEffect(() => {
    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // Add a new order
  const addOrder = (order) => {
    setOrders((previousOrders) => [
      ...previousOrders,
      order,
    ]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;