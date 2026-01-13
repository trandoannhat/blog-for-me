import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Khởi tạo blogs là mảng rỗng để tránh lỗi .map() khi chưa có dữ liệu
  const [blogs, setBlogs] = useState([]);
  const [profile, setProfile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // Trạng thái chờ kiểm tra đăng nhập

  // Lấy URL từ biến môi trường
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("jwt");

      if (token) {
        try {
          const { data } = await axios.get(
            `${BACKEND_URL}/api/users/my-profile`,
            {
              withCredentials: true,
              headers: {
                "Content-Type": "application/json",
                // Thêm Authorization header nếu backend yêu cầu
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setProfile(data.user);
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Lỗi xác thực:", error);
          // Nếu token hết hạn hoặc lỗi, xóa sạch trạng thái
          localStorage.removeItem("jwt");
          setIsAuthenticated(false);
          setProfile(null);
        }
      }
      setLoading(false); // Kết thúc quá trình kiểm tra profile
    };

    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/blogs/all-blogs`, {
          withCredentials: true,
        });
        setBlogs(data);
      } catch (error) {
        console.error("Lỗi tải blogs:", error);
      }
    };

    fetchBlogs();
    fetchProfile();
  }, [BACKEND_URL]); // dependency array có BACKEND_URL

  return (
    <AuthContext.Provider
      value={{
        blogs,
        profile,
        setProfile,
        isAuthenticated,
        setIsAuthenticated,
        loading,
      }}
    >
      {/* Nếu loading = true, bạn có thể hiện một Spinner hoặc trang trống 
        để tránh việc hiện trang Login rồi mới nhảy sang Dashboard 
      */}
      {!loading ? (
        children
      ) : (
        <div className="flex items-center justify-center h-screen">
          <p className="text-blue-500 animate-pulse">Đang tải dữ liệu...</p>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
