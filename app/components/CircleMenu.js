"use client";
import { useRouter } from "next/navigation";

export default function CircleMenu() {
  const router = useRouter();

  const menu = [
    { name: "Live", path: "/live" },
    { name: "Branches", path: "/branches" },
    { name: "Mubende", path: "/branches/mubende" },
    { name: "Silonko", path: "/branches/silonko" },
    { name: "Budaka", path: "/branches/budaka" },
  ];

  return (
    <div className="circle-container">
      {menu.map((item, i) => (
        <div
          key={i}
          className="circle"
          onClick={() => router.push(item.path)}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
}