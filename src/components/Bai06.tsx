import { useEffect, useState } from "react";

export default function Bai06() {
  const [key, setKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKey(event.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      {key ? `Phím bạn vừa nhấn: ${key}` : "Hãy nhấn một phím bất kỳ..."}
    </div>
  );
}
