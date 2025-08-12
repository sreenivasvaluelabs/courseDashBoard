import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, AlertCircle, Percent, TrendingUp, TrendingDown } from "lucide-react";
import { type DashboardStats } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardsProps {
  stats?: DashboardStats;
  isLoading: boolean;
}

export default function StatsCards({ stats, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="shadow-sm border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <Skeleton className="w-8 h-8 rounded-md mr-4" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const cards = [
    {
      title: "Completed",
      value: stats?.completedCourses || 0,
      icon: CheckCircle,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      trend: "+12%",
      trendIcon: TrendingUp,
      trendColor: "text-green-600",
    },
    {
      title: "In Progress",
      value: stats?.inProgressCourses || 0,
      icon: Clock,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      trend: "+8%",
      trendIcon: TrendingUp,
      trendColor: "text-yellow-600",
    },
    {
      title: "Not Started",
      value: stats?.notStartedCourses || 0,
      icon: AlertCircle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      trend: "-5%",
      trendIcon: TrendingDown,
      trendColor: "text-red-600",
    },
    {
      title: "Completion Rate",
      value: `${stats?.completionRate?.toFixed(1) || 0}%`,
      icon: Percent,
      iconBg: "bg-cognizant-light",
      iconColor: "text-cognizant-blue",
      trend: "+3%",
      trendIcon: TrendingUp,
      trendColor: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        const TrendIcon = card.trendIcon;
        
        return (
          <Card key={card.title} className="shadow-sm border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`flex-shrink-0 w-8 h-8 ${card.iconBg} rounded-md flex items-center justify-center`}>
                  <Icon className={`h-4 w-4 ${card.iconColor}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-semibold text-gray-900">{card.value}</p>
                  <p className={`text-sm flex items-center ${card.trendColor}`}>
                    <TrendIcon className="h-3 w-3 mr-1" />
                    {card.trend} from last month
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
