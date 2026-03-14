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

  // إنشاء إشعار صغير
  const toast = document.createElement("div");
  toast.innerText = `${product.name} added to cart!`;
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.right = "20px";
  toast.style.backgroundColor = "#c6a75e";
  toast.style.color = "#111";
  toast.style.padding = "10px 15px";
  toast.style.borderRadius = "6px";
  toast.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
  toast.style.zIndex = 1000;
  toast.style.fontWeight = "bold";
  toast.style.opacity = 0;
  toast.style.transition = "opacity 0.3s";

  document.body.appendChild(toast);

  // إظهار الإشعار تدريجيًا ثم إخفاؤه
  setTimeout(() => {
    toast.style.opacity = 1;
  }, 50);

  setTimeout(() => {
    toast.style.opacity = 0;
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 1500);
};
