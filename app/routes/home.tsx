import type { Route } from "./+types/home";
import { useEffect, useState } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Clock" },
    { name: "description", content: "Minimal Remix clock app" },
  ];
}

function formatAMPM(date: Date) {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? "pm" : "am";

  hours %= 12;
  const displayHours = hours || 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;

  return `${displayHours}:${displayMinutes} ${ampm}`;
}

export default function Home() {
  const [time, setTime] = useState(() => formatAMPM(new Date()));

  useEffect(() => {
    const updateTime = () => setTime(formatAMPM(new Date()));
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main
      style={{
        margin: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgb(28,28,28)",
        borderRadius: "8px",
        fontFamily: "Helvetica, Arial, sans-serif",
        color: "white",
        fontSize: "100px",
        textTransform: "uppercase",
        overflow: "hidden",
        minHeight: "100dvh",
      }}
    >
      <div id="box">{time}</div>
    </main>
  );
}
