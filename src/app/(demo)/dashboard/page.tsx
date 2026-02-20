import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdminDashboard } from "@/app/components/admin-dashboard";
import { JobPlanner } from "@/app/components/job-planner";
import { BarChart, Bot } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold font-headline">Dashboard</h1>
        <p className="text-muted-foreground text-lg">Your command center for projects, estimates, and planning.</p>
      </div>

      <Tabs defaultValue="admin-dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="admin-dashboard"><BarChart className="mr-2 h-4 w-4" />Admin Dashboard</TabsTrigger>
          <TabsTrigger value="job-planner"><Bot className="mr-2 h-4 w-4" />AI Job Planner</TabsTrigger>
        </TabsList>
        <TabsContent value="admin-dashboard">
          <AdminDashboard />
        </TabsContent>
        <TabsContent value="job-planner">
          <JobPlanner />
        </TabsContent>
      </Tabs>
    </div>
  );
}
