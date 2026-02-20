"use client";

import { useState } from "react";
import { generateBillOfMaterials, BillOfMaterialsOutput } from "@/ai/flows/ai-bill-of-materials-generation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Upload, Bot, Loader, AlertTriangle, FileText, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";

export function AIBomGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<BillOfMaterialsOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
      setError(null);
    }
  };
  
  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload a project plan to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const projectPlanDataUri = await readFileAsDataURL(file);
      const aiResult = await generateBillOfMaterials({
        projectPlanDataUri,
        projectDescription: "Analyze this electrical blueprint for a standard residential project."
      });
      setResult(aiResult);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        title: "AI Analysis Failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Bot /> Bill of Materials Generator</CardTitle>
        <CardDescription>Upload a blueprint or project plan, and our AI will generate a preliminary bill of materials and effort estimate.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <div className="flex items-center justify-center w-full">
              <label htmlFor="ai-file-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                  <div className="flex flex-col items-center justify-center">
                      <Upload className="w-8 h-8 mb-2 text-muted-foreground"/>
                      <p className="text-sm text-muted-foreground"><span className="font-semibold">Click to upload plan</span></p>
                  </div>
                  <Input id="ai-file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/svg+xml" />
              </label>
            </div>
            {filePreview && (
              <div className="mt-4 p-2 border rounded-lg">
                <p className="text-sm font-medium mb-2">Plan Preview:</p>
                <div className="relative aspect-video rounded-md overflow-hidden">
                  <Image src={filePreview} alt="File preview" layout="fill" objectFit="contain" />
                </div>
              </div>
            )}
        </div>
        
        <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          {isLoading ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Generate with AI"
          )}
        </Button>

        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileText />Bill of Materials</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead className="text-right">Quantity</TableHead>
                            <TableHead>Unit</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.billOfMaterials.map((item, index) => (
                            <TableRow key={index}>
                                <TableCell className="font-medium">{item.item}</TableCell>
                                <TableCell className="text-right">{item.quantity}</TableCell>
                                <TableCell>{item.unit}</TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Clock />Estimated Effort</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">{result.estimatedEffortHours} <span className="text-lg font-medium text-muted-foreground">hours</span></p>
                    {result.notes && <p className="text-sm text-muted-foreground mt-2"><strong>Notes:</strong> {result.notes}</p>}
                </CardContent>
             </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
