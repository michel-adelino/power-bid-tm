import { EstimatorForm } from "@/app/components/estimator-form";
import { AIBomGenerator } from "@/app/components/ai-bom-generator";
import { Separator } from "@/components/ui/separator";

export default function EstimatorPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl font-bold font-headline">Project Estimator</h1>
        <p className="text-muted-foreground text-lg">Create a new estimate or use our AI to analyze your project plans.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold font-headline">Manual Estimate</h2>
          <EstimatorForm />
        </div>
        <div className="space-y-8">
          <h2 className="text-2xl font-semibold font-headline">AI-Powered Analysis</h2>
          <AIBomGenerator />
        </div>
      </div>
    </div>
  );
}
