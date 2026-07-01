

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SelectCoursePage = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  const handleSelect = async (courseId: number) => {
    const user = JSON.parse(localStorage.getItem("quran_user") || "{}");

    await fetch("http://localhost:5000/api/users/select-course", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: user.id,
        courseId,
      }),
    });

    navigate(`/select-teacher/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-background px-6 py-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Choose Your <span className="text-primary">Course</span>
        </h1>
        <p className="text-muted-foreground">
          Start your Quran learning journey by selecting a course that fits your goals.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="group bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>

            {/* Title */}
            <h2 className="text-lg font-display font-semibold mb-2">
              {course.title}
            </h2>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {course.description || "Structured Quran learning program with expert teachers."}
            </p>

            {/* Price */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-accent">
                $ 100. {course.price}
              </span>
              <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                Monthly
              </span>
            </div>

            {/* Button */}
            <Button
              onClick={() => handleSelect(course.id)}
              className="w-full gradient-teal text-primary-foreground border-0"
            >
              Select Course <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectCoursePage;