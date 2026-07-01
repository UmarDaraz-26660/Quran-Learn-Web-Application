import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CreditCard, Landmark } from "lucide-react";

const PaymentPage = () => {
  const [txn, setTxn] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!txn) {
      alert("Please enter transaction ID");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/payment/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        method: "bank",
        transactionId: txn,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Payment submitted! Waiting for approval.");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted px-4">
      
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-xl p-6 md:p-8">
        
        {/* HEADER */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
            <CreditCard className="h-6 w-6 text-primary" />
          </div>

          <h1 className="text-2xl font-bold">Complete Your Payment</h1>
          <p className="text-sm text-muted-foreground">
            Secure your course enrollment
          </p>
        </div>

        {/* PRICE CARD */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6 text-center">
          <p className="text-sm text-muted-foreground">Course Price</p>
          <h2 className="text-3xl font-bold text-primary">$ 100</h2>
        </div>

        {/* BANK DETAILS */}
        <div className="bg-muted/40 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Landmark className="h-5 w-5 text-primary" />
            <h3 className="font-semibold">Bank Transfer Details</h3>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bank Name</span>
              <span className="font-medium">Meezan Bank</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Account Title</span>
              <span className="font-medium">Quran Academy</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">Account Number</span>
              <span className="font-medium">123456789</span>
            </div>
          </div>
        </div>

        {/* TRANSACTION INPUT */}
        <div className="mb-6">
          <label className="text-sm font-medium mb-1 block">
            Transaction ID
          </label>
          <input
            type="text"
            placeholder="Enter your bank transaction ID"
            className="w-full border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            value={txn}
            onChange={(e) => setTxn(e.target.value)}
          />
          <p className="text-xs text-muted-foreground mt-1">
            After transferring payment, enter the reference ID here
          </p>
        </div>

        {/* BUTTON */}
        <Button
          onClick={handleSubmit}
          className="w-full gradient-teal text-primary-foreground border-0 h-11 text-base font-medium"
        >
          Submit Payment
        </Button>

        {/* FOOTER NOTE */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          Your access will be activated after payment verification.
        </p>
      </div>
    </div>
  );
};

export default PaymentPage;