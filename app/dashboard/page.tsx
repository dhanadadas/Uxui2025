import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Activity,
  CreditCard,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: CreditCard,
  },
  {
    title: "Active Users",
    value: "+2,350",
    change: "+180.1%",
    trend: "up",
    icon: Users,
  },
  {
    title: "API Calls",
    value: "+12,234",
    change: "+19%",
    trend: "up",
    icon: Activity,
  },
  {
    title: "Conversion Rate",
    value: "3.2%",
    change: "-4.3%",
    trend: "down",
    icon: TrendingUp,
  },
];

const recentActivity = [
  {
    id: 1,
    user: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "+$1,999.00",
    time: "2 minutes ago",
  },
  {
    id: 2,
    user: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "+$39.00",
    time: "15 minutes ago",
  },
  {
    id: 3,
    user: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "+$299.00",
    time: "1 hour ago",
  },
  {
    id: 4,
    user: "William Kim",
    email: "will@email.com",
    amount: "+$99.00",
    time: "2 hours ago",
  },
  {
    id: 5,
    user: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "+$39.00",
    time: "3 hours ago",
  },
];

const apiEndpoints = [
  { name: "/api/users", calls: "1,234", status: "Healthy", responseTime: "45ms" },
  { name: "/api/products", calls: "856", status: "Healthy", responseTime: "32ms" },
  { name: "/api/orders", calls: "2,456", status: "Warning", responseTime: "156ms" },
  { name: "/api/analytics", calls: "543", status: "Healthy", responseTime: "28ms" },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-[hsl(var(--muted-foreground))]">
              Welcome back! Here's an overview of your platform.
            </p>
          </div>
          <Button>
            Download Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-[hsl(var(--muted-foreground))] flex items-center mt-1">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                  )}
                  <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>
                    {stat.change}
                  </span>
                  <span className="ml-1">from last month</span>
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Recent Activity */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>You made 265 sales this month.</CardDescription>
              </div>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] flex items-center justify-center font-semibold">
                    {activity.user.charAt(0)}
                  </div>
                  <div className="ml-4 space-y-1 flex-1">
                    <p className="text-sm font-medium leading-none">{activity.user}</p>
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                      {activity.email}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{activity.amount}</div>
                    <div className="text-xs text-[hsl(var(--muted-foreground))]">
                      {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* API Status */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>API Endpoints</CardTitle>
            <CardDescription>Monitor your API performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {apiEndpoints.map((endpoint) => (
                <div key={endpoint.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <code className="text-sm font-mono">{endpoint.name}</code>
                    <Badge
                      variant={endpoint.status === "Healthy" ? "default" : "secondary"}
                      className={
                        endpoint.status === "Healthy"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }
                    >
                      {endpoint.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[hsl(var(--muted-foreground))]">
                    <span>{endpoint.calls} calls</span>
                    <span>{endpoint.responseTime}</span>
                  </div>
                  <div className="h-2 bg-[hsl(var(--secondary))] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        endpoint.status === "Healthy" ? "bg-green-500" : "bg-yellow-500"
                      }`}
                      style={{
                        width: endpoint.status === "Healthy" ? "95%" : "60%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline">Create New User</Button>
              <Button variant="outline">Generate API Key</Button>
              <Button variant="outline">View Logs</Button>
              <Button variant="outline">Export Data</Button>
              <Button variant="outline">Settings</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
