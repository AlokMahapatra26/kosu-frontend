interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
}

export default function StatsCard({ title, value, icon }: StatsCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-green-200 hover:border-green-400 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-green-600">{value}</p>
        </div>
        {icon && <div className="text-green-600">{icon}</div>}
      </div>
    </div>
  );
}
