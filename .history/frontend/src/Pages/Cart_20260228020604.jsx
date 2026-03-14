const checkout = async () => {
  try {
    await apiRequest({
      endpoint: "/orders",
      method: "POST",
      auth: true,
      body: {
        items: cart.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      },
    });

    alert("Order created successfully");
    setCart([]);
  } catch (err) {
    alert(err.message);
  }
};
