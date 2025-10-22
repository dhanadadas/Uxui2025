"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Send, Copy, Check } from "lucide-react";

const methods = ["GET", "POST", "PUT", "PATCH", "DELETE"];

const sampleEndpoints = [
  { name: "Get Users", method: "GET", url: "/api/users" },
  { name: "Get User by ID", method: "GET", url: "/api/users/1" },
  { name: "Create User", method: "POST", url: "/api/users" },
  { name: "Update User", method: "PUT", url: "/api/users/1" },
  { name: "Delete User", method: "DELETE", url: "/api/users/1" },
];

const sampleResponse = {
  status: 200,
  statusText: "OK",
  data: {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    createdAt: "2025-01-15T10:30:00Z",
    updatedAt: "2025-01-20T14:45:00Z",
  },
  headers: {
    "content-type": "application/json",
    "x-request-id": "abc123-def456-ghi789",
    "x-ratelimit-remaining": "99",
  },
};

export default function APIPlaygroundPage() {
  const [selectedMethod, setSelectedMethod] = useState("GET");
  const [url, setUrl] = useState("https://api.webtools.dev/api/users");
  const [requestBody, setRequestBody] = useState("");
  const [response, setResponse] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSendRequest = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResponse(JSON.stringify(sampleResponse, null, 2));
      setIsLoading(false);
    }, 1000);
  };

  const handleCopyResponse = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSampleEndpoint = (endpoint: typeof sampleEndpoints[0]) => {
    setSelectedMethod(endpoint.method);
    setUrl(`https://api.webtools.dev${endpoint.url}`);
    if (endpoint.method === "POST" || endpoint.method === "PUT") {
      setRequestBody(JSON.stringify({
        name: "John Doe",
        email: "john@example.com",
        role: "user"
      }, null, 2));
    } else {
      setRequestBody("");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">API Playground</h1>
        <p className="text-xl text-[hsl(var(--muted-foreground))]">
          Test and explore API endpoints interactively
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Playground */}
        <div className="lg:col-span-2 space-y-6">
          {/* Request Builder */}
          <Card>
            <CardHeader>
              <CardTitle>Request Builder</CardTitle>
              <CardDescription>Configure your API request</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Method and URL */}
              <div className="flex gap-2">
                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="h-10 rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                >
                  {methods.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter API endpoint URL"
                  className="flex-1"
                />
                <Button onClick={handleSendRequest} disabled={isLoading}>
                  {isLoading ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send
                    </>
                  )}
                </Button>
              </div>

              {/* Request Body */}
              {(selectedMethod === "POST" || selectedMethod === "PUT" || selectedMethod === "PATCH") && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Request Body (JSON)</label>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    className="w-full min-h-[200px] rounded-md border border-[hsl(var(--input))] bg-[hsl(var(--background))] p-3 text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))]"
                    placeholder='{\n  "key": "value"\n}'
                  />
                </div>
              )}

              {/* Headers */}
              <div>
                <label className="text-sm font-medium mb-2 block">Headers</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input placeholder="Authorization" className="flex-1" />
                    <Input placeholder="Bearer token..." className="flex-1" />
                  </div>
                  <Button variant="outline" size="sm">+ Add Header</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Response */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Response</CardTitle>
                  <CardDescription>API response will appear here</CardDescription>
                </div>
                {response && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleCopyResponse}
                  >
                    {copied ? (
                      <Check className="h-4 w-4 mr-2" />
                    ) : (
                      <Copy className="h-4 w-4 mr-2" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {response ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-500">200 OK</Badge>
                    <span className="text-sm text-[hsl(var(--muted-foreground))]">
                      Response time: 145ms
                    </span>
                  </div>
                  <pre className="p-4 rounded-md bg-[hsl(var(--secondary))] overflow-x-auto text-sm font-mono">
                    {response}
                  </pre>
                </div>
              ) : (
                <div className="text-center py-12 text-[hsl(var(--muted-foreground))]">
                  Send a request to see the response
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Sample Endpoints */}
          <Card>
            <CardHeader>
              <CardTitle>Sample Endpoints</CardTitle>
              <CardDescription>Quick start with examples</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {sampleEndpoints.map((endpoint) => (
                <button
                  key={`${endpoint.method}-${endpoint.url}`}
                  onClick={() => loadSampleEndpoint(endpoint)}
                  className="w-full text-left p-3 rounded-md border border-[hsl(var(--border))] hover:bg-[hsl(var(--accent))] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        endpoint.method === "GET"
                          ? "border-blue-500 text-blue-500"
                          : endpoint.method === "POST"
                          ? "border-green-500 text-green-500"
                          : endpoint.method === "PUT"
                          ? "border-yellow-500 text-yellow-500"
                          : "border-red-500 text-red-500"
                      }`}
                    >
                      {endpoint.method}
                    </Badge>
                    <span className="text-sm font-medium">{endpoint.name}</span>
                  </div>
                  <code className="text-xs text-[hsl(var(--muted-foreground))]">
                    {endpoint.url}
                  </code>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Documentation */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-[hsl(var(--muted-foreground))]">
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] mb-1">Authentication</p>
                <p>Add Authorization header with your API key</p>
              </div>
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] mb-1">Rate Limits</p>
                <p>100 requests per minute for free tier</p>
              </div>
              <div>
                <p className="font-medium text-[hsl(var(--foreground))] mb-1">Response Format</p>
                <p>All responses are in JSON format</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
