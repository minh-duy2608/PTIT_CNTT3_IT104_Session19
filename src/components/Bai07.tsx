import React, { useRef } from "react";

export default function Bai07() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <div>
        <h1> Cuộn tới nội dung</h1>
        <button onClick={handleScroll} > Đi tới phần nội dung </button>
      </div>
      <div>
        <p>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p>
          Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài và tạo hiệu ứng
          cuộn mượt mà.
        </p>
        <p>
          Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung, ví dụ đoạn văn bản giả lập
          hoặc box chứa hình ảnh.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sed lacus id
          quam iaculis consequat.
        </p>
        <p>
          Duis nec nulla sit amet libero dapibus ultricies sit amet nec sapien. Etiam
          volutpat urna sed lacus feugiat, sit amet vulputate nisl fermentum.
        </p>
        <p>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
        <p>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
        <p>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
      </div>
    </div>
  );
}