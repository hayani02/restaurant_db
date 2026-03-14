const API_URL = "http://localhost:3000/api";

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token;

      if (!token) throw new Error("Token is not valid");

      headers["Authorization"] = `Bearer ${token}`;
    } catch (err) {
      // إذا كان هناك خطأ في قراءة user من localStorage
      throw new Error("Token is not valid");
    }
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    // محاولة قراءة رسالة الخطأ من السيرفر، fallback للرسالة الافتراضية
    let errMessage = "Server error";
    try {
      const errData = await res.json();
      errMessage = errData.message || errMessage;
    } catch (e) {}
    throw new Error(errMessage);
  }

  return res.json();
};
