

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { User, Mail, Star, ChevronRight } from "lucide-react";

const SelectTeacherPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/teachers?courseId=${courseId}`)
      .then(res => res.json())
      .then(data => setTeachers(data));
  }, [courseId]);

  const selectTeacher = async (teacherId: number) => {
    setLoading(true);

    const token = localStorage.getItem("token");

    await fetch("http://localhost:5000/api/users/select-teacher", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ teacherId }),
    });

    setLoading(false);
    // navigate("/student");
    navigate("/payment");
  };

  return (
    <div className="min-h-screen bg-background px-6 py-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
          Choose Your <span className="text-primary">Teacher</span>
        </h1>
        <p className="text-muted-foreground">
          Select a certified teacher for your course and start your learning journey.
        </p>
      </div>

      {/* Teachers Grid */}
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teachers.map((t: any) => (
          <div
            key={t.id}
            className="group bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300"
          >
            {/* Avatar */}
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <User className="h-7 w-7 text-primary" />
            </div>

            {/* Name */}
            <h2 className="text-lg font-display font-semibold mb-1">
              {t.name}
            </h2>

            {/* Email */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Mail className="h-4 w-4" />
              <span>{t.email}</span>
            </div>

            {/* Rating (fake for UI) */}
            <div className="flex items-center gap-1 mb-4 text-accent">
              <Star className="h-4 w-4 fill-accent" />
              <Star className="h-4 w-4 fill-accent" />
              <Star className="h-4 w-4 fill-accent" />
              <Star className="h-4 w-4 fill-accent" />
              <Star className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground ml-2">
                4.0 Rating
              </span>
            </div>

            {/* Features */}
            <ul className="text-xs text-muted-foreground space-y-1 mb-5">
              <li>✔ Certified Teacher</li>
              <li>✔ 1-on-1 Sessions</li>
              <li>✔ Flexible Timing</li>
            </ul>

            {/* Button */}
            <Button
              onClick={() => selectTeacher(t.id)}
              disabled={loading}
              className="w-full gradient-teal text-primary-foreground border-0"
            >
              {loading ? "Selecting..." : "Select Teacher"}
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {teachers.length === 0 && (
        <div className="text-center mt-20 text-muted-foreground">
          No teachers available for this course.
        </div>
      )}
    </div>
  );
};

export default SelectTeacherPage;