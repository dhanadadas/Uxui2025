import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Code, FileJson, Terminal, Wrench, Image as ImageIcon, Lock } from "lucide-react";

const tools = [
  {
    id: "json-formatter",
    name: "JSON Formatter",
    description: "Format, validate, and beautify JSON data with syntax highlighting and error detection.",
    icon: FileJson,
    category: "Data",
    status: "Active",
    features: ["Validation", "Minify", "Prettify"],
    url: "/tools/json-formatter",
  },
  {
    id: "base64",
    name: "Base64 Encoder/Decoder",
    description: "Encode text to Base64 or decode Base64 back to text. Fast and secure.",
    icon: Code,
    category: "Utilities",
    status: "Active",
    features: ["Encode", "Decode", "Copy"],
    url: "/tools/base64",
  },
  {
    id: "hash-generator",
    name: "Hash Generator",
    description: "Generate cryptographic hashes and checksums for data integrity verification.",
    icon: Lock,
    category: "Security",
    status: "Active",
    features: ["SHA-1", "SHA-256", "SHA-512"],
    url: "/tools/hash-generator",
  },
  {
    id: "api-tester",
    name: "API Tester",
    description: "Test RESTful APIs with support for all HTTP methods and authentication.",
    icon: Terminal,
    category: "API",
    status: "Coming Soon",
    features: ["REST", "Auth", "History"],
    url: "#",
  },
  {
    id: "image-optimizer",
    name: "Image Optimizer",
    description: "Compress and optimize images while maintaining quality for web performance.",
    icon: ImageIcon,
    category: "Media",
    status: "Coming Soon",
    features: ["Resize", "Compress", "Convert"],
    url: "#",
  },
  {
    id: "code-editor",
    name: "Code Editor",
    description: "Online code editor with syntax highlighting for multiple programming languages.",
    icon: Code,
    category: "Development",
    status: "Coming Soon",
    features: ["Multi-language", "Auto-complete", "Themes"],
    url: "#",
  },
];

const categories = ["All", "Development", "API", "Data", "Media", "Security", "Utilities"];

export default function ToolsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Web Development Tools</h1>
        <p className="text-xl text-[hsl(var(--muted-foreground))] max-w-3xl">
          Explore our collection of powerful web development tools designed to streamline your workflow
          and boost productivity.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={category === "All" ? "default" : "outline"}
            className="cursor-pointer hover:bg-[hsl(var(--accent))] px-4 py-2"
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card key={tool.id} className="flex flex-col hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge
                    variant={tool.status === "Active" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {tool.status}
                  </Badge>
                </div>
                <CardTitle className="mb-2">{tool.name}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-3">
                  <span className="text-sm font-medium text-[hsl(var(--muted-foreground))]">
                    Category: {tool.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tool.features.map((feature) => (
                    <Badge key={feature} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                {tool.status === "Active" ? (
                  <Link href={tool.url} className="w-full">
                    <Button className="w-full">
                      Open Tool
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                ) : (
                  <Button variant="secondary" className="w-full" disabled>
                    Coming Soon
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center">
        <Card className="p-8 bg-[hsl(var(--secondary))]">
          <h3 className="text-2xl font-bold mb-4">Need a Specific Tool?</h3>
          <p className="text-[hsl(var(--muted-foreground))] mb-6">
            We're constantly adding new tools based on user feedback. Let us know what you need!
          </p>
          <Button size="lg">Request a Tool</Button>
        </Card>
      </div>
    </div>
  );
}
