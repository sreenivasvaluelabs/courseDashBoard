import { Card, CardContent } from "@/components/ui/card";
import { Users, CheckCircle, XCircle, Lightbulb, TrendingUp, TrendingDown } from "lucide-react";
import { type DashboardStats } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

interface StatsCardsProps {
  stats?: DashboardStats;
  isLoading: boolean;
}

export default function StatsCards({ stats, isLoading }: StatsCardsProps) {
  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-4 mb-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="shadow-sm border border-gray-200 flex-1 min-w-[200px] max-w-[250px]">
            <CardContent className="p-4">
              <div className="flex items-center">
                <Skeleton className="w-8 h-8 rounded-md mr-3" />
                <div className="space-y-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-6 w-12" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const totalAssociates = stats?.totalAssociates || 0;
  const course1NotCompleted = totalAssociates - (stats?.course1Completed || 0);
  const course2NotCompleted = totalAssociates - (stats?.course2Completed || 0);
  const course3NotCompleted = totalAssociates - (stats?.course3Completed || 0);

  const cards = [
    {
      title: "Total Associates",
      value: totalAssociates,
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Training Completed",
      value: stats?.trainingCompletedCount || 0,
      icon: CheckCircle,
      iconBg: "bg-cognizant-light",
      iconColor: "text-cognizant-blue",
    },
    {
      title: "Course 1 Completed",
      value: stats?.course1Completed || 0,
      subValue: `${course1NotCompleted} not completed`,
      icon: CheckCircle,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Course 2 Completed", 
      value: stats?.course2Completed || 0,
      subValue: `${course2NotCompleted} not completed`,
      icon: CheckCircle,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Course 3 Completed",
      value: stats?.course3Completed || 0,
      subValue: `${course3NotCompleted} not completed`,
      icon: CheckCircle,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Idea Contributors",
      value: stats?.ideaContributorCount || 0,
      icon: Lightbulb,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
  ];

  console.log('Stats Cards Data:', { totalCards: cards.length, stats, course2: stats?.course2Completed, course3: stats?.course3Completed });

  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        
        return (
          <Card key={card.title} className="shadow-sm border border-gray-200 flex-1 min-w-[200px] max-w-[250px]">
            <CardContent className="p-4">
              <div className="flex items-center">
                <div className={`${card.iconBg} p-2 rounded-md mr-3 flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-gray-600">{card.title}</p>
                  <p className="text-xl font-bold text-gray-900">{card.value}</p>
                  {card.subValue && (
                    <p className="text-xs text-gray-500">{card.subValue}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
