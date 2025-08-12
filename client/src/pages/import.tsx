import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, AlertCircle, CheckCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string>("");
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
        toast({
          title: "Invalid file type",
          description: "Please select an Excel file (.xlsx)",
          variant: "destructive"
        });
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please select an Excel file to upload",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    setUploadProgress("Preparing file upload...");

    try {
      const formData = new FormData();
      formData.append("excel", file);

      setUploadProgress("Uploading file and processing data...");

      const response = await fetch("/api/import/excel", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Upload failed");
      }

      const result = await response.json();
      
      setUploadProgress("Upload completed successfully!");
      
      toast({
        title: "Upload successful",
        description: `Processed ${result.recordsProcessed} employee records`,
      });

      // Clear the file input
      setFile(null);
      const fileInput = document.getElementById("file-input") as HTMLInputElement;
      if (fileInput) fileInput.value = "";

    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload file",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
      setUploadProgress("");
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Import Excel Data</h1>
        <p className="text-gray-600">
          Upload a new Excel file to replace all existing employee training data
        </p>
      </div>

      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="file-input" className="block text-sm font-medium text-gray-700 mb-2">
                Select Excel File (.xlsx)
              </label>
              <Input
                id="file-input"
                type="file"
                accept=".xlsx"
                onChange={handleFileChange}
                disabled={isUploading}
                className="cursor-pointer"
              />
            </div>

            {file && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-sm text-blue-700">
                  Selected file: <strong>{file.name}</strong>
                </p>
                <p className="text-xs text-blue-600">
                  Size: {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            )}

            <Button 
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="w-full"
              size="lg"
            >
              {isUploading ? (
                <>
                  <Upload className="w-4 h-4 mr-2 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Excel File
                </>
              )}
            </Button>

            {uploadProgress && (
              <div className="bg-green-50 p-3 rounded-lg">
                <p className="text-sm text-green-700">{uploadProgress}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>Important:</strong> Uploading a new Excel file will completely replace all existing employee data. 
          Make sure your Excel file contains all the employee records you want to keep.
        </AlertDescription>
      </Alert>

      <Card className="mt-6">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-3">Excel File Requirements</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• File format: Excel (.xlsx) only</p>
            <p>• Required columns: Associate ID, Associate Name, Course completion columns</p>
            <p>• The system will automatically detect and map columns from your Excel file</p>
            <p>• All existing data will be deleted and replaced with the new file data</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}