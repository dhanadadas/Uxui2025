"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { BookOpen, Code2, Rocket, Settings, FileText } from "lucide-react";

const docsSections = [
  {
    title: "Getting Started",
    icon: Rocket,
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Quick Start", href: "/docs/quick-start" },
      { title: "Installation", href: "/docs/installation" },
    ],
  },
  {
    title: "Core Concepts",
    icon: BookOpen,
    items: [
      { title: "Architecture", href: "/docs/architecture" },
      { title: "Components", href: "/docs/components" },
      { title: "API Reference", href: "/docs/api-reference" },
    ],
  },
  {
    title: "Guides",
    icon: FileText,
    items: [
      { title: "Authentication", href: "/docs/authentication" },
      { title: "Data Fetching", href: "/docs/data-fetching" },
      { title: "Deployment", href: "/docs/deployment" },
    ],
  },
  {
    title: "Advanced",
    icon: Code2,
    items: [
      { title: "Custom Hooks", href: "/docs/custom-hooks" },
      { title: "Performance", href: "/docs/performance" },
      { title: "Testing", href: "/docs/testing" },
    ],
  },
  {
    title: "Configuration",
    icon: Settings,
    items: [
      { title: "Environment", href: "/docs/environment" },
      { title: "Theming", href: "/docs/theming" },
    ],
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-20 space-y-6">
            {docsSections.map((section) => {
              const Icon = section.icon;
              return (
                <div key={section.title}>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="h-4 w-4 text-[hsl(var(--primary))]" />
                    <h3 className="font-semibold text-sm">{section.title}</h3>
                  </div>
                  <ul className="space-y-2 ml-6 border-l border-[hsl(var(--border))]">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block pl-4 py-1 text-sm transition-colors hover:text-[hsl(var(--primary))]",
                            pathname === item.href
                              ? "text-[hsl(var(--primary))] font-medium border-l-2 border-[hsl(var(--primary))] -ml-px"
                              : "text-[hsl(var(--muted-foreground))]"
                          )}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
