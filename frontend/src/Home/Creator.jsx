import axios from "axios";
import React, { useEffect, useState } from "react";

function Creator() {
  const [admin, setAdmin] = useState([]);
  const [loading, setLoading] = useState(true);

  // Lấy URL từ biến môi trường
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const { data } = await axios.get(`${BACKEND_URL}/api/users/admins`, {
          withCredentials: true,
        });
        // console.log(data.admins); // Đã comment log
        setAdmin(data.admins);
      } catch (error) {
        // console.error("Lỗi lấy danh sách tác giả:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmins();
  }, [BACKEND_URL]);

  return (
    <div className="container mx-auto p-6 my-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-l-4 border-blue-600 pl-4">
        Tác Giả Nổi Bật
      </h1>

      {!loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {admin && admin.length > 0 ? (
            admin.slice(0, 4).map((element) => (
              <div
                key={element._id}
                className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
              >
                {/* Khung ảnh đại diện tròn */}
                <div className="relative mb-4">
                  <img
                    src={element?.photo?.url}
                    alt={element?.name}
                    className="w-40 h-40 md:w-48 md:h-48 object-cover rounded-full border-4 border-blue-50 transition-transform duration-500 hover:scale-105"
                  />
                  {/* Badge trang trí nhỏ */}
                  <div className="absolute bottom-2 right-2 bg-blue-600 w-6 h-6 rounded-full border-2 border-white"></div>
                </div>

                {/* Thông tin tác giả */}
                <div className="text-center">
                  <p className="text-lg font-bold text-gray-900">
                    {element?.name}
                  </p>
                  <p className="text-blue-600 text-sm font-medium uppercase tracking-wider mt-1">
                    {element?.role === "admin" ? "Quản trị viên" : "Tác giả"}
                  </p>
                  <p className="text-gray-400 text-xs mt-2 italic">
                    {element?.education || "Chuyên gia sáng tạo"}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-gray-500">
              Chưa có danh sách tác giả.
            </div>
          )}
        </div>
      ) : (
        <div className="flex justify-center items-center py-20">
          <div className="animate-pulse text-blue-600 font-medium">
            Đang tải danh sách tác giả...
          </div>
        </div>
      )}
    </div>
  );
}

export default Creator;
