import React from "react";

export default function Header() {
  return (
    <header className="bg-green-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Madrasa Online</h1>
      <nav>
        <ul className="flex space-x-4">
          <li>Home</li>
          <li>About</li>
          <li>Courses</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
