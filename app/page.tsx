import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Sparkles, Zap, Shield, Code2, Database, Palette } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built with Next.js 14 and optimized for speed with server-side rendering and static generation.",
    badge: "Performance",
  },
  {
    icon: Shield,
    title: "Type-Safe",
    description: "Full TypeScript support ensures robust code with compile-time error checking.",
    badge: "Reliability",
  },
  {
    icon: Palette,
    title: "Modern UI",
    description: "Beautiful, responsive design with Tailwind CSS and custom components.",
    badge: "Design",
  },
  {
    icon: Database,
    title: "Mock API",
    description: "Realistic API mocking with MSW for seamless development experience.",
    badge: "Development",
  },
  {
    icon: Code2,
    title: "Developer Tools",
    description: "Comprehensive API playground and documentation for easy integration.",
    badge: "Tools",
  },
  {
    icon: Sparkles,
    title: "Best Practices",
    description: "Following industry standards for UX/UI and code architecture.",
    badge: "Quality",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Badge className="mb-4" variant="secondary">
            Modern Web Development Platform
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
            Build Amazing Web Apps with{" "}
            <span className="text-[hsl(var(--primary))]">WebTools</span>
          </h1>
          <p className="text-xl text-[hsl(var(--muted-foreground))] mb-8 max-w-2xl mx-auto">
            A comprehensive showcase of modern web development tools, featuring interactive API playground,
            detailed documentation, and a beautiful demo dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/tools">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Tools
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Documentation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16 bg-[hsl(var(--secondary))]">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything You Need for Modern Development
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="transition-all hover:shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <div className="p-2 rounded-lg bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline">{feature.badge}</Badge>
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24">
        <Card className="mx-auto max-w-4xl bg-gradient-to-r from-[hsl(var(--primary))] to-blue-600 text-white border-0">
          <CardContent className="p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg mb-8 opacity-90">
                Explore our tools, dive into the documentation, or try the interactive API playground.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    View Dashboard
                  </Button>
                </Link>
                <Link href="/api-playground">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10">
                    Try API Playground
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
