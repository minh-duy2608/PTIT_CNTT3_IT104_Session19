import { useState } from "react";

export default function Bai05() {
  const quotes: string[] = [
    "Học, học nữa, học mãi.",
    "Thất bại là mẹ thành công.",
    "Không gì là không thể.",
    "Kiến tha lâu đầy tổ.",
    "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
  ];

  const [quote, setQuote] = useState<string>("");

  const handleNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div>
      <h2>Câu nói truyền cảm hứng hôm nay:</h2>
      <p>{quote || "Nhấn nút để lấy câu nói đầu tiên"}</p>
      <button onClick={handleNewQuote}>Lấy câu nói mới</button>
    </div>
  );
}
