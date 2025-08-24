"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("/");

  useEffect(() => {
    const cookieTab = Cookies.get("activeTab");
    if (cookieTab) setActiveTab(cookieTab);
  }, []);

  useEffect(() => {
    Cookies.set("activeTab", activeTab);
  }, [activeTab]);

  const tabs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Escape Room", path: "/escape-room" },
    { name: "Coding Races", path: "/coding-races" },
    { name: "Court Room", path: "/court-room" }
  ];

  return (
    <header className="p-4 border-b flex justify-between items-center">
      <div className="flex space-x-4">
        {tabs.map((tab) => (
          <Link
            key={tab.path}
            href={tab.path}
            className={activeTab === tab.path ? "font-bold" : ""}
            onClick={() => setActiveTab(tab.path)}
          >
            {tab.name}
          </Link>
        ))}
      </div>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="p-2 border rounded"
      >
        {theme === "dark" ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
