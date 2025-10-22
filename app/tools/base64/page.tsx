"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import { Copy, Check, FileCode, ArrowRight } from "lucide-react";

export default function Base64Page() {
  const [encodeInput, setEncodeInput] = useState("");
  const [encodeOutput, setEncodeOutput] = useState("");
  const [decodeInput, setDecodeInput] = useState("");
  const [decodeOutput, setDecodeOutput] = useState("");
  const [copied, setCopied] = useState<"encode" | "decode" | null>(null);

  const handleEncode = () => {
    if (!encodeInput.trim()) {
      toast({
        title: "Error",
        description: "Please enter some text to encode",
        variant: "error",
      });
      return;
    }

    try {
      const encoded = btoa(encodeInput);
      setEncodeOutput(encoded);
      toast({
        title: "Success",
        description: "Text encoded successfully",
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Failed to encode text",
        variant: "error",
      });
    }
  };

  const handleDecode = () => {
    if (!decodeInput.trim()) {
      toast({
        title: "Error",
        description: "Please enter some Base64 to decode",
        variant: "error",
      });
      return;
    }

    try {
      const decoded = atob(decodeInput);
      setDecodeOutput(decoded);
      toast({
        title: "Success",
        description: "Base64 decoded successfully",
        variant: "success",
      });
    } catch (e) {
      toast({
        title: "Error",
        description: "Invalid Base64 string",
        variant: "error",
      });
    }
  };

  const handleCopy = async (text: string, type: "encode" | "decode") => {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
      toast({
        title: "Copied",
        description: "Copied to clipboard",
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

  const clearEncode = () => {
    setEncodeInput("");
    setEncodeOutput("");
  };

  const clearDecode = () => {
    setDecodeInput("");
    setDecodeOutput("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <FileCode className="h-8 w-8 text-[hsl(var(--primary))]" />
          <h1 className="text-4xl font-bold">Base64 Encoder/Decoder</h1>
        </div>
        <p className="text-xl text-[hsl(var(--muted-foreground))]">
          Encode text to Base64 or decode Base64 back to text. Fast and secure.
        </p>
      </div>

      <Tabs defaultValue="encode" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="encode">Encode</TabsTrigger>
          <TabsTrigger value="decode">Decode</TabsTrigger>
        </TabsList>

        {/* Encode Tab */}
        <TabsContent value="encode">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Input */}
            <Card>
              <CardHeader>
                <CardTitle>Plain Text</CardTitle>
                <CardDescription>Enter text to encode</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={encodeInput}
                  onChange={(e) => setEncodeInput(e.target.value)}
                  placeholder="Enter text here..."
                  className="min-h-[300px] font-mono text-sm"
                />
                <div className="flex gap-2">
                  <Button onClick={handleEncode} className="flex-1">
                    Encode to Base64
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={clearEncode}>
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Output */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Base64 Output</CardTitle>
                    <CardDescription>Encoded result</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(encodeOutput, "encode")}
                    disabled={!encodeOutput}
                  >
                    {copied === "encode" ? (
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
                {encodeOutput ? (
                  <div className="p-4 bg-[hsl(var(--muted))] rounded-md min-h-[300px] overflow-x-auto">
                    <pre className="text-sm font-mono break-all whitespace-pre-wrap">
                      {encodeOutput}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center justify-center min-h-[300px] text-[hsl(var(--muted-foreground))]">
                    Encoded Base64 will appear here
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Decode Tab */}
        <TabsContent value="decode">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Input */}
            <Card>
              <CardHeader>
                <CardTitle>Base64 Input</CardTitle>
                <CardDescription>Enter Base64 to decode</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  value={decodeInput}
                  onChange={(e) => setDecodeInput(e.target.value)}
                  placeholder="Enter Base64 here..."
                  className="min-h-[300px] font-mono text-sm"
                />
                <div className="flex gap-2">
                  <Button onClick={handleDecode} className="flex-1">
                    Decode from Base64
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={clearDecode}>
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Output */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Plain Text Output</CardTitle>
                    <CardDescription>Decoded result</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(decodeOutput, "decode")}
                    disabled={!decodeOutput}
                  >
                    {copied === "decode" ? (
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
                {decodeOutput ? (
                  <div className="p-4 bg-[hsl(var(--muted))] rounded-md min-h-[300px] overflow-x-auto">
                    <pre className="text-sm font-mono whitespace-pre-wrap">
                      {decodeOutput}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center justify-center min-h-[300px] text-[hsl(var(--muted-foreground))]">
                    Decoded text will appear here
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Info */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>About Base64</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-[hsl(var(--muted-foreground))]">
            <p>
              Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII
              string format. It's commonly used for:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Encoding data in URLs and form data</li>
              <li>Embedding images in HTML/CSS (Data URLs)</li>
              <li>Transmitting binary data over text-based protocols</li>
              <li>Email attachments (MIME)</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
