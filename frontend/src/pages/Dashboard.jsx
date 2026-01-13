import { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import Sidebar from "../dashboard/Sidebar";
import MyProfile from "../dashboard/MyProfile";
import MyBlogs from "../dashboard/MyBlogs";
import CreateBlog from "../dashboard/CreateBlog";
import UpdateBlog from "../dashboard/UpdateBlog";
import { Navigate } from "react-router-dom";

function Dashboard() {
  const { profile, isAuthenticated } = useAuth();
  const [component, setComponent] = useState("My Blogs");

  // Kiểm tra quyền truy cập: Nếu chưa đăng nhập hoặc không phải admin thì đẩy về trang chủ
  if (!isAuthenticated) {
    return <Navigate to={"/"} />;
  }

  return (
    <div className="flex flex-col sm:flex-row min-h-screen bg-gray-50">
      {/* Sidebar cố định bên trái trên màn hình lớn */}
      <aside className="sm:w-64 flex-shrink-0">
        <Sidebar component={component} setComponent={setComponent} />
      </aside>

      {/* Vùng nội dung chính bên phải */}
      <main className="flex-1 w-full transition-all duration-300">
        <div className="container mx-auto">
          {component === "My Profile" ? (
            <MyProfile />
          ) : component === "Create Blog" ? (
            <CreateBlog />
          ) : component === "Update Blog" ? (
            <UpdateBlog />
          ) : (
            <MyBlogs />
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
