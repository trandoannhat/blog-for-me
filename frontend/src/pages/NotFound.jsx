import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      {/* Số 404 lớn tạo điểm nhấn */}
      <h1 className="text-9xl font-extrabold text-blue-500 tracking-widest">
        404
      </h1>

      {/* Thông báo chính */}
      <div className="bg-white px-4 text-sm rounded rotate-12 absolute border border-blue-500 text-blue-500 font-semibold">
        Trang không tồn tại
      </div>

      <div className="mt-8">
        <p className="text-2xl md:text-3xl font-medium text-gray-800 mb-4">
          Rất tiếc! Chúng tôi không tìm thấy trang này.
        </p>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Có vẻ như đường dẫn đã bị hỏng hoặc trang web đã được chuyển sang một
          địa chỉ khác. Đừng lo lắng, hãy thử quay lại trang chủ nhé.
        </p>

        {/* Nút quay về trang chủ */}
        <Link
          to="/"
          className="px-8 py-3 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition duration-300 shadow-lg"
        >
          Quay về Trang chủ
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
