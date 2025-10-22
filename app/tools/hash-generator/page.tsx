"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Copy, Check, Hash, Sparkles } from "lucide-react";

type HashAlgorithm = "SHA-1" | "SHA-256" | "SHA-384" | "SHA-512";

interface HashResult {
  algorithm: string;
  hash: string;
}

export default function HashGeneratorPage() {
  const [input, setInput] = useState("");
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<HashAlgorithm>("SHA-256");
  const [results, setResults] = useState<HashResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const algorithms: HashAlgorithm[] = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];

  const generateHash = async (text: string, algorithm: HashAlgorithm): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
    return hashHex;
  };

  const handleGenerate = async () => {
    if (!input.trim()) {
      toast({
        title: "Error",
        description: "Please enter some text to hash",
        variant: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const hash = await generateHash(input, selectedAlgorithm);
      const newResult: HashResult = {
        algorithm: selectedAlgorithm,
        hash,
      };
      setResults([newResult, ...results]);
      toast({
        title: "Success",
        description: `${selectedAlgorithm} hash generated successfully`,
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to generate hash",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAll = async () => {
    if (!input.trim()) {
      toast({
        title: "Error",
        description: "Please enter some text to hash",
        variant: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const newResults: HashResult[] = [];
      for (const algorithm of algorithms) {
        const hash = await generateHash(input, algorithm);
        newResults.push({ algorithm, hash });
      }
      setResults(newResults);
      toast({
        title: "Success",
        description: "All hashes generated successfully",
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to generate hashes",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
      toast({
        title: "Copied",
        description: "Hash copied to clipboard",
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
    setResults([]);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Hash className="h-8 w-8 text-[hsl(var(--primary))]" />
          <h1 className="text-4xl font-bold">Hash Generator</h1>
        </div>
        <p className="text-xl text-[hsl(var(--muted-foreground))]">
          Generate cryptographic hashes with multiple algorithms (SHA-1, SHA-256, SHA-384, SHA-512).
        </p>
      </div>

      {/* Input Section */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Input Text</CardTitle>
          <CardDescription>Enter text to generate hash</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text here..."
            className="min-h-[150px] font-mono text-sm"
          />

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">Algorithm</label>
              <select
                value={selectedAlgorithm}
                onChange={(e) => setSelectedAlgorithm(e.target.value as HashAlgorithm)}
                className="flex h-10 w-full appearance-none rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 py-2 text-sm ring-offset-[hsl(var(--background))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2"
              >
                {algorithms.map((algo) => (
                  <option key={algo} value={algo}>
                    {algo}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end gap-2">
              <Button onClick={handleGenerate} disabled={loading}>
                {loading ? "Generating..." : "Generate Hash"}
              </Button>
              <Button
                variant="outline"
                onClick={handleGenerateAll}
                disabled={loading}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                All Algorithms
              </Button>
              <Button variant="outline" onClick={clearAll}>
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      {results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Hash Results</CardTitle>
            <CardDescription>{results.length} hash(es) generated</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {results.map((result, index) => (
                <div
                  key={`${result.algorithm}-${index}`}
                  className="p-4 bg-[hsl(var(--muted))] rounded-lg space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{result.algorithm}</Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(result.hash, index)}
                    >
                      {copiedIndex === index ? (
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
                  <code className="block text-sm font-mono break-all p-3 bg-[hsl(var(--background))] rounded">
                    {result.hash}
                  </code>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Info Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>About Hash Functions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[hsl(var(--muted-foreground))]">
            <div>
              <h4 className="font-medium text-[hsl(var(--foreground))] mb-2">SHA-1 (160-bit)</h4>
              <p>
                Older algorithm, now considered cryptographically broken. Not recommended for
                security-critical applications.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[hsl(var(--foreground))] mb-2">SHA-256 (256-bit)</h4>
              <p>
                Most commonly used SHA-2 variant. Widely adopted and considered secure for most
                applications.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[hsl(var(--foreground))] mb-2">SHA-384 (384-bit)</h4>
              <p>
                Higher security variant of SHA-2. Suitable for applications requiring additional
                security margin.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-[hsl(var(--foreground))] mb-2">SHA-512 (512-bit)</h4>
              <p>
                Strongest SHA-2 variant. Provides maximum security but with slightly higher
                computational cost.
              </p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-md">
            <p className="text-sm">
              <strong>Note:</strong> These hashes are generated client-side using the Web Crypto
              API. Your data never leaves your browser.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
