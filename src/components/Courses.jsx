import React from "react";

export default function Courses() {
  const courses = ["Quran Recitation", "Hadith Studies", "Fiqh", "Arabic Language"];
  return (
    <section className="p-10 bg-green-50">
      <h3 className="text-3xl font-bold mb-4">Our Courses</h3>
      <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course, i) => (
          <li key={i} className="bg-white p-4 shadow rounded">{course}</li>
        ))}
      </ul>
    </section>
  );
}
