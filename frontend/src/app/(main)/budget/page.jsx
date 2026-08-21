"use client";

import { useState } from "react";
import { Wallet, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MOCK_BUDGET, getSummary, MOCK_TRANSACTIONS } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";

export default function BudgetPage() {
  const { expense } = getSummary(MOCK_TRANSACTIONS);
  const [budgetLimit, setBudgetLimit] = useState(MOCK_BUDGET.amount);
  const [isEditing, setIsEditing] = useState(false);

  const usagePercent = Math.min((expense / budgetLimit) * 100, 100);
  const remaining = Math.max(budgetLimit - expense, 0);

  const handleSave = () => {
    // Mock save
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Budget</h1>
        <p className="text-muted-foreground mt-1">Set limits and track your monthly spending.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-2xl md:col-span-2">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Overall Monthly Budget
              </h3>
              <p className="text-sm text-muted-foreground mt-1">August 2026</p>
            </div>
            {!isEditing ? (
              <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>Edit Limit</Button>
            ) : (
              <div className="flex items-center gap-2">
                <Input 
                  type="number" 
                  value={budgetLimit} 
                  onChange={(e) => setBudgetLimit(Number(e.target.value))}
                  className="w-24 h-8"
                />
                <Button size="sm" onClick={handleSave}>Save</Button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-3xl font-bold">{formatCurrency(expense)}</p>
                <p className="text-sm text-muted-foreground font-medium">Spent so far</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-semibold text-muted-foreground">{formatCurrency(budgetLimit)}</p>
                <p className="text-sm text-muted-foreground font-medium">Monthly Limit</p>
              </div>
            </div>

            <div className="h-4 w-full bg-accent rounded-full overflow-hidden mt-4">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${usagePercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${usagePercent > 90 ? 'bg-red-500' : usagePercent > 75 ? 'bg-yellow-500' : 'bg-primary'}`}
              />
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-2xl flex flex-col justify-center items-center text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${usagePercent > 90 ? 'bg-red-500/10' : 'bg-green-500/10'}`}>
            <Wallet className={`w-8 h-8 ${usagePercent > 90 ? 'text-red-500' : 'text-green-500'}`} />
          </div>
          <h4 className="text-muted-foreground font-medium mb-1">Remaining Budget</h4>
          <p className={`text-3xl font-bold ${usagePercent > 90 ? 'text-red-500' : 'text-green-500'}`}>
            {formatCurrency(remaining)}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            You can spend about {formatCurrency(remaining / 15)} per day for the rest of the month.
          </p>
        </div>
      </div>
    </div>
  );
}
