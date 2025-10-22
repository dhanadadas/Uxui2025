"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { Copy, Check, FileJson, AlertCircle } from "lucide-react";

export default function JSONFormatterPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [indent, setIndent] = useState(2);

  const validateJSON = (text: string): { valid: boolean; error?: string } => {
    try {
      JSON.parse(text);
      return { valid: true };
    } catch (e) {
      return { valid: false, error: (e as Error).message };
    }
  };

  const formatJSON = (spaces: number = 2) => {
    if (!input.trim()) {
      setError("Please enter some JSON");
      return;
    }

    const validation = validateJSON(input);
    if (!validation.valid) {
      setError(validation.error || "Invalid JSON");
      toast({
        title: "Invalid JSON",
        description: validation.error,
        variant: "error",
      });
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, spaces);
      setOutput(formatted);
      setError(null);
      toast({
        title: "Success",
        description: "JSON formatted successfully",
        variant: "success",
      });
    } catch (e) {
      const errorMsg = (e as Error).message;
      setError(errorMsg);
      toast({
        title: "Error",
        description: errorMsg,
        variant: "error",
      });
    }
  };

  const minifyJSON = () => {
    if (!input.trim()) {
      setError("Please enter some JSON");
      return;
    }

    const validation = validateJSON(input);
    if (!validation.valid) {
      setError(validation.error || "Invalid JSON");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError(null);
      toast({
        title: "Success",
        description: "JSON minified successfully",
        variant: "success",
      });
    } catch (e) {
      const errorMsg = (e as Error).message;
      setError(errorMsg);
    }
  };

  const handleCopy = async () => {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Copied",
        description: "JSON copied to clipboard",
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "error",
      });
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError(null);
  };

  const loadSample = () => {
    const sample = {
      name: "John Doe",
      email: "john@example.com",
      age: 30,
      address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
      },
      hobbies: ["reading", "coding", "gaming"],
      active: true
    };
    setInput(JSON.stringify(sample));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileJson className="h-8 w-8 text-[hsl(var(--primary))]" />
          <h1 className="text-4xl font-bold">JSON Formatter</h1>
        </div>
        <p className="text-xl text-[hsl(var(--muted-foreground))]">
          Format, validate, and beautify JSON data with syntax highlighting and error detection.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Input JSON</CardTitle>
                <CardDescription>Paste or type your JSON here</CardDescription>
              </div>
              <Button variant="outline" size="sm" onClick={loadSample}>
                Load Sample
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"key": "value"}'
              className="min-h-[400px] font-mono text-sm"
              error={!!error}
            />

            {error && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-md text-red-900 text-sm">
                <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">Invalid JSON</p>
                  <p className="text-xs mt-1">{error}</p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <Button onClick={() => formatJSON(indent)}>
                Format (Spaces: {indent})
              </Button>
              <Button variant="outline" onClick={minifyJSON}>
                Minify
              </Button>
              <Button variant="outline" onClick={clearAll}>
                Clear
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Indentation:</label>
              {[2, 4].map((spaces) => (
                <Badge
                  key={spaces}
                  variant={indent === spaces ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setIndent(spaces)}
                >
                  {spaces} spaces
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Output</CardTitle>
                <CardDescription>Formatted JSON result</CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopy}
                disabled={!output}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {output ? (
              <pre className="p-4 bg-[hsl(var(--muted))] rounded-md overflow-x-auto min-h-[400px] text-sm font-mono">
                {output}
              </pre>
            ) : (
              <div className="flex items-center justify-center min-h-[400px] text-[hsl(var(--muted-foreground))]">
                Formatted JSON will appear here
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Features */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Features</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-medium mb-1">Validation</h4>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                Real-time JSON validation with detailed error messages
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Formatting</h4>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                Beautify JSON with customizable indentation (2 or 4 spaces)
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-1">Minify</h4>
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                Compress JSON by removing whitespace and newlines
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
