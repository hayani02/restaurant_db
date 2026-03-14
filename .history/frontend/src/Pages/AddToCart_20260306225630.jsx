export const addToCart = (product) => {
  // جلب السلة من LocalStorage
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // البحث إذا المنتج موجود مسبقًا
  const existing = cart.find((item) => item.id === product.id);

  let updatedCart;

  if (existing) {
    // زيادة الكمية إذا المنتج موجود
    updatedCart = cart.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
    );
  } else {
    // إضافة المنتج لأول مرة
    updatedCart = [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      },
    ];
  }

  // حفظ السلة المحدثة
  localStorage.setItem("cart", JSON.stringify(updatedCart));

  // تنبيه صغير عند الإضافة (يمكن تغييره لاحقًا لإشعار أفضل)
  console.log(`${product.name} added to cart`);
};
