import React from 'react'
import { TrendingUp } from 'lucide-react'
import Card from '@/components/ui/Card'

const StatsCard = ({ title, value, subtitle, icon, trend }) => (
  <Card className="hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      <div className="bg-blue-100 p-3 rounded-lg">
        {icon}
      </div>
    </div>
    {trend && (
      <div className="flex items-center gap-2 mt-3">
        <TrendingUp className="h-4 w-4 text-green-500" />
        <span className="text-sm text-green-600">{trend}</span>
      </div>
    )}
  </Card>
);

export default StatsCard;