export function StatCard({ title, value, icon: Icon, trend }) {
  return (
    <div className="glass-card p-6 rounded-2xl flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-3xl font-bold">{value}</span>
        {trend && (
          <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-500' : 'text-red-500'}`}>
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}% from last month
          </span>
        )}
      </div>
    </div>
  );
}
