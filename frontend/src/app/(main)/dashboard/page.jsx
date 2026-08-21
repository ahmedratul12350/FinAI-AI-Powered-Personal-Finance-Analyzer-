"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Wallet, Sparkles } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { CategoryChart } from "@/components/CategoryChart";
import { MOCK_TRANSACTIONS, MOCK_BUDGET, MOCK_AI_INSIGHTS, getSummary, getExpensesByCategory } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const { income, expense, balance } = getSummary(MOCK_TRANSACTIONS);
  const categoryData = getExpensesByCategory(MOCK_TRANSACTIONS);
  
  const budgetUsagePercent = Math.min((expense / MOCK_BUDGET.amount) * 100, 100);
  const latestInsight = MOCK_AI_INSIGHTS[0];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Here's your financial overview for this month.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Balance" 
          value={formatCurrency(balance)} 
          icon={Wallet} 
        />
        <StatCard 
          title="Total Income" 
          value={formatCurrency(income)} 
          icon={ArrowUpRight} 
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard 
          title="Total Expenses" 
          value={formatCurrency(expense)} 
          icon={ArrowDownRight} 
          trend={{ value: 5, isPositive: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expenses by Category */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Expenses by Category</h3>
          <CategoryChart data={categoryData} />
        </div>

        <div className="space-y-6">
          {/* Budget Overview */}
          <div className="glass-card p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Monthly Budget</h3>
              <Link href="/budget" className="text-sm text-primary hover:underline font-medium">
                Manage
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Used: {formatCurrency(expense)}</span>
                <span className="font-medium">Limit: {formatCurrency(MOCK_BUDGET.amount)}</span>
              </div>
              <div className="h-3 w-full bg-accent rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${budgetUsagePercent}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${budgetUsagePercent > 90 ? 'bg-red-500' : 'bg-primary'}`}
                />
              </div>
              <p className="text-xs text-muted-foreground text-right">
                {budgetUsagePercent.toFixed(1)}% used
              </p>
            </div>
          </div>

          {/* AI Insight Preview */}
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold">AI Insight</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
              "{latestInsight.content}"
            </p>
            <Link href="/ai-insights">
              <Button variant="outline" size="sm" className="w-full">
                Ask FinAI
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
