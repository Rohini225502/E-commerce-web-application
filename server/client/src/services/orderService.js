import API from "./api";

export const createOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  const res = await API.post("/orders", orderData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};


export const getMyOrders = async () => {
  const token = localStorage.getItem("token");

  const res = await API.get("/orders/myorders", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data;
};