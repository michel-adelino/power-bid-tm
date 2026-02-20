"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Upload, DollarSign, ArrowLeft, ArrowRight, Home, Building, Factory, FileText, Sparkles } from "lucide-react";
import Image from "next/image";

const steps = [
  { id: 1, name: "Project Type" },
  { id: 2, name: "Project Details" },
  { id: 3, name: "Uploads" },
  { id: 4, name: "Review & Price" },
];

const materialFactors = {
  basic: 1.0,
  standard: 1.5,
  premium: 2.2,
};

const projectTypeRates = {
  residential: 15,
  commercial: 25,
  industrial: 40,
};

export function EstimatorForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [projectType, setProjectType] = useState("residential");
  const [areaSize, setAreaSize] = useState([500]);
  const [materialQuality, setMaterialQuality] = useState("standard");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [filePreviews, setFilePreviews] = useState<string[]>([]);

  const totalPrice = useMemo(() => {
    const baseRate = projectTypeRates[projectType as keyof typeof projectTypeRates];
    const materialFactor = materialFactors[materialQuality as keyof typeof materialFactors];
    const size = areaSize[0];
    const laborFactor = 1.2; // Mock labor factor

    const price = baseRate * size * materialFactor * laborFactor;
    return price.toFixed(2);
  }, [projectType, areaSize, materialQuality]);
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...files]);

      const newPreviews = files.map(file => URL.createObjectURL(file));
      setFilePreviews(prev => [...prev, ...newPreviews]);
    }
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const progress = (currentStep / steps.length) * 100;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Step {currentStep}: {steps[currentStep - 1].name}</CardTitle>
        <Progress value={progress} className="w-full mt-2" />
      </CardHeader>
      <CardContent className="min-h-[350px]">
        {currentStep === 1 && (
          <div className="space-y-6">
            <Label className="text-lg">Select the project type</Label>
            <RadioGroup value={projectType} onValueChange={setProjectType} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.keys(projectTypeRates).map(type => (
                <Label key={type} htmlFor={type} className="flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer hover:bg-accent/20 data-[state=checked]:bg-accent/30 data-[state=checked]:border-accent">
                   <RadioGroupItem value={type} id={type} className="sr-only" />
                  {type === 'residential' && <Home className="w-8 h-8 mb-2" />}
                  {type === 'commercial' && <Building className="w-8 h-8 mb-2" />}
                  {type === 'industrial' && <Factory className="w-8 h-8 mb-2" />}
                  <span className="font-semibold capitalize">{type}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-8">
            <div>
              <Label htmlFor="area-size" className="text-lg">Area Size (sq ft)</Label>
              <div className="flex items-center gap-4 mt-2">
                <Slider id="area-size" min={100} max={10000} step={50} value={areaSize} onValueChange={setAreaSize} />
                <span className="font-bold w-24 text-center">{areaSize[0]} sq ft</span>
              </div>
            </div>
            <div>
              <Label htmlFor="material-quality" className="text-lg">Material Quality</Label>
              <Select value={materialQuality} onValueChange={setMaterialQuality}>
                <SelectTrigger id="material-quality" className="w-full mt-2">
                  <SelectValue placeholder="Select quality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <Label className="text-lg">Upload Photos or Blueprints</Label>
            <div className="flex items-center justify-center w-full">
              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-4 text-muted-foreground"/>
                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-muted-foreground">SVG, PNG, JPG or PDF (MAX. 800x400px)</p>
                  </div>
                  <Input id="dropzone-file" type="file" className="hidden" multiple onChange={handleFileUpload} />
              </label>
            </div>
            {filePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    {filePreviews.map((src, index) => (
                        <div key={index} className="relative aspect-video rounded-lg overflow-hidden border">
                            <Image src={src} alt={`Preview ${index + 1}`} layout="fill" objectFit="cover" />
                        </div>
                    ))}
                </div>
            )}
          </div>
        )}
        
        {currentStep === 4 && (
          <Card className="bg-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileText />Estimate Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Project Type:</span>
                <span className="font-semibold capitalize">{projectType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Area Size:</span>
                <span className="font-semibold">{areaSize[0]} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Material Quality:</span>
                <span className="font-semibold capitalize">{materialQuality}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t">
                <span className="text-lg font-bold">Estimated Total:</span>
                <span className="text-2xl font-bold flex items-center text-green-600"><DollarSign className="w-6 h-6 mr-1" />{totalPrice}</span>
              </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={prevStep} disabled={currentStep === 1}>
          <ArrowLeft className="mr-2" /> Previous
        </Button>
        {currentStep < steps.length ? (
          <Button onClick={nextStep} className="bg-accent text-accent-foreground hover:bg-accent/90">
            Next <ArrowRight className="ml-2" />
          </Button>
        ) : (
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Sparkles className="mr-2" />Finalize Estimate
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
