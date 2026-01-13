import React from "react";
import { useAuth } from "../context/AuthProvider";

function About() {
  const { profile } = useAuth();

  return (
    <div className="container mx-auto my-12 p-4 space-y-9 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 border-b-4 border-blue-800 inline-block">
        Giới thiệu
      </h1>

      <p className="text-gray-700 text-lg">
        Xin chào, tôi là{" "}
        <strong className="text-blue-800 font-semibold hover:scale-105 duration-500 inline-block cursor-default">
          {profile?.user?.name || "Lập trình viên"}
        </strong>
        , một nhà phát triển **Full-stack** chuyên nghiệp với nền tảng kỹ năng
        vững chắc ở cả Front-end và Back-end. Với niềm đam mê xây dựng các ứng
        dụng web năng động, có độ phản hồi cao và thân thiện với người dùng, tôi
        luôn nỗ lực tạo ra những trải nghiệm kỹ thuật số mượt mà và tối ưu nhất.
      </p>

      <section>
        <h2 className="font-semibold text-blue-800 text-xl mb-3">
          Chuyên môn kỹ thuật:
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          <p>
            <span className="font-bold">Front-End:</span> Thành thạo các
            framework và thư viện JavaScript hiện đại như React.js, Angular và
            Vue.js. Kỹ năng chuyên sâu về HTML5, CSS3 và các nguyên tắc thiết kế
            đáp ứng (Responsive Design) để tạo ra giao diện trực quan, bắt mắt.
          </p>
          <p>
            <span className="font-bold">Back-End:</span> Có kinh nghiệm với các
            công nghệ phía máy chủ như Node.js, Express.js và Django. Quản trị
            cơ sở dữ liệu hiệu quả với cả SQL (MySQL, PostgreSQL) và NoSQL
            (MongoDB).
          </p>
          <p>
            <span className="font-bold">DevOps & Cloud:</span> Am hiểu về
            container hóa (Docker, Kubernetes) và quy trình triển khai tự động
            CI/CD. Có kinh nghiệm vận hành trên các nền tảng đám mây lớn như
            AWS, Azure và Google Cloud.
          </p>
        </div>
      </section>

      <section>
        <h2 className="font-semibold text-blue-800 text-xl mb-3">
          Điểm mạnh chuyên nghiệp:
        </h2>
        <p className="text-gray-700">
          Tôi đã phát triển và triển khai thành công nhiều ứng dụng Full-stack,
          minh chứng cho khả năng giải quyết vấn đề phức tạp và sự tỉ mỉ trong
          từng chi tiết. Tôi luôn đề cao tinh thần phối hợp nhóm
          (cross-functional teams) để đem lại giải pháp phần mềm chất lượng cao
          trong thời hạn nghiêm ngặt. Việc không ngừng học hỏi và thích nghi với
          các công nghệ mới là kim chỉ nam giúp tôi bắt kịp dòng chảy không
          ngừng của thế giới công nghệ.
        </p>
      </section>

      <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-800">
        <p className="italic text-gray-700">
          Tôi tận tâm cống hiến chuyên môn của mình để đóng góp vào các dự án
          đổi mới sáng tạo. Dù là xử lý giao diện Front-end hay logic hệ thống
          Back-end, mục tiêu cao nhất của tôi vẫn là mang đến những giải pháp kỹ
          thuật số xuất sắc, vượt mong đợi của khách hàng và đáp ứng tốt nhất
          nhu cầu người dùng.
        </p>
      </div>

      <section>
        <h2 className="font-semibold text-blue-800 text-xl mb-3">
          Sở thích cá nhân & Cảm hứng:
        </h2>
        <p className="text-gray-700">
          Bên cạnh công việc, tôi là một người yêu thích thể thao và tìm thấy
          nhiều cảm hứng từ sự kiên trì, nỗ lực. Gia đình và bạn bè luôn là điểm
          tựa lớn nhất, thúc đẩy tôi không ngừng vươn xa hơn mỗi ngày. Chính sự
          cạnh tranh lành mạnh và sự hỗ trợ từ những người đồng hành đã giúp tôi
          hình thành tư duy cầu tiến và khao khát đạt đến sự hoàn hảo trong mọi
          sản phẩm mình tạo ra.
        </p>
      </section>
    </div>
  );
}

export default About;
