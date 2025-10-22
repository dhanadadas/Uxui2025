import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Code, Info } from "lucide-react";

export default function DocsPage() {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none">
      <div className="mb-8">
        <Badge className="mb-4">Documentation</Badge>
        <h1 className="text-4xl font-bold mb-4">Introduction to WebTools</h1>
        <p className="text-xl text-[hsl(var(--muted-foreground))]">
          Welcome to the WebTools documentation. Learn how to build modern web applications
          with our comprehensive toolkit and best practices.
        </p>
      </div>

      <Card className="mb-8 border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/5">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-[hsl(var(--primary))]" />
            <CardTitle>Quick Overview</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-[hsl(var(--muted-foreground))]">
            WebTools is a comprehensive platform showcasing modern web development practices,
            featuring server-side rendering, type safety, and beautiful UI components.
          </p>
        </CardContent>
      </Card>

      <h2 className="text-3xl font-bold mb-4">What is WebTools?</h2>
      <p>
        WebTools is a demonstration platform that showcases best practices in modern web development.
        Built with cutting-edge technologies, it provides developers with:
      </p>

      <ul className="space-y-2 my-6">
        <li className="flex items-start gap-2">
          <span className="text-[hsl(var(--primary))]">"</span>
          <span>A collection of powerful web development tools</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[hsl(var(--primary))]">"</span>
          <span>Comprehensive API documentation and playground</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[hsl(var(--primary))]">"</span>
          <span>Beautiful, responsive UI components</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[hsl(var(--primary))]">"</span>
          <span>Server-side rendering for optimal performance</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[hsl(var(--primary))]">"</span>
          <span>Full TypeScript support for type safety</span>
        </li>
      </ul>

      <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Frontend</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Next.js 14</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">React Framework</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">TypeScript</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">Type Safety</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Tailwind CSS</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">Styling</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tools & Libraries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">MSW</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">API Mocking</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Zustand</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">State Management</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Lucide Icons</Badge>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">Icons</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-3xl font-bold mb-4">Key Features</h2>

      <div className="space-y-4 my-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Server-Side Rendering
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Built with Next.js App Router, providing automatic server-side rendering for improved
              performance, SEO, and user experience.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Type Safety
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Full TypeScript integration ensures robust code with compile-time type checking,
              reducing runtime errors and improving developer experience.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Modern UI/UX
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Beautiful, accessible components built with Tailwind CSS following modern design
              principles and best practices for user experience.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-3xl font-bold mb-4">Getting Started</h2>
      <p className="mb-4">
        To get started with WebTools, explore the different sections:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <Card className="hover:shadow-lg transition-all cursor-pointer">
          <CardHeader>
            <CardTitle>Quick Start Guide</CardTitle>
            <CardDescription>
              Learn the basics and get up and running in minutes
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-all cursor-pointer">
          <CardHeader>
            <CardTitle>API Reference</CardTitle>
            <CardDescription>
              Detailed documentation of all available APIs and endpoints
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-all cursor-pointer">
          <CardHeader>
            <CardTitle>Component Library</CardTitle>
            <CardDescription>
              Browse and learn about all available UI components
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-lg transition-all cursor-pointer">
          <CardHeader>
            <CardTitle>Best Practices</CardTitle>
            <CardDescription>
              Learn recommended patterns and approaches for development
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
