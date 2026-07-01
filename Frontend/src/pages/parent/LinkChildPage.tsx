import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const LinkChildPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const linkChild = async () => {
    const token = localStorage.getItem("token");
    setLoading(true);

    const res = await fetch("http://localhost:5000/api/users/link-child", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      alert("Child linked successfully");
      window.location.href = "/parent"; // ✅ redirect to dashboard
    } else {
      alert(data.error || "Failed to link child");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="bg-card shadow-xl rounded-2xl p-8 w-full max-w-md">
        
        <h1 className="text-2xl font-bold mb-2 text-center">
          Link Your Child 👶
        </h1>

        <p className="text-muted-foreground text-sm text-center mb-6">
          Enter your child’s registered email to connect
        </p>

        <Input
          type="email"
          placeholder="child@example.com"
          className="mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          className="w-full gradient-teal"
          onClick={linkChild}
          disabled={loading}
        >
          {loading ? "Linking..." : "Link Child"}
        </Button>
      </div>
    </div>
  );
};

export default LinkChildPage;