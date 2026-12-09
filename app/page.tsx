import Link from "next/link";
import {
  Accessibility,
  ArrowUpRight,
  Blocks,
  Brackets,
  Compass,
  Layers3,
  Palette,
  Sparkles,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const resources = [
  {
    icon: Blocks,
    title: "Components",
    description:
      "A growing collection of flexible building blocks, ready to make your next idea feel real.",
    action: "Browse components",
  },
  {
    icon: Layers3,
    title: "Patterns",
    description:
      "Explore practical layouts for navigation, forms, dashboards, and the everyday moments in between. Start with a pattern, then make it your own.",
    action: "Explore patterns",
  },
  {
    icon: Palette,
    title: "Color & tokens",
    description:
      "Build a visual language that stays consistent as your product grows.",
    action: "View the palette",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description:
      "Small, thoughtful details make products easier for everyone to use. Find guidance for keyboard access, contrast, labels, and clear feedback.",
    action: "Read the guide",
  },
  {
    icon: Sparkles,
    title: "Motion",
    description:
      "Add just enough movement to make an interface feel responsive and clear.",
    action: "See motion ideas",
  },
  {
    icon: Brackets,
    title: "Code examples",
    description:
      "Go from inspiration to implementation with useful examples and copyable snippets. Keep your focus on the product, not the plumbing.",
    action: "Browse examples",
  },
  {
    icon: Compass,
    title: "Getting started",
    description:
      "A friendly path from first install to your first polished screen.",
    action: "Get started",
  },
  {
    icon: ArrowUpRight,
    title: "What's new",
    description:
      "Catch up on the latest additions, refinements, and ideas from the community. There is always something new to try.",
    action: "See what's new",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-14 sm:px-8 lg:px-10 lg:py-20">
      <header className="mb-10 max-w-2xl sm:mb-12">
        <p className="mb-3 text-sm font-semibold tracking-wide text-primary">
          VIBE CODE TOOLKIT
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Build better interfaces, one detail at a time.
        </h1>
        <p className="mt-3 text-base leading-7 text-muted-foreground">
          Explore practical components, patterns, and guidance to turn your
          ideas into polished, accessible experiences.
        </p>
      </header>

      <section
        aria-label="Browse the toolkit"
        className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {resources.map(({ icon: Icon, title, description, action }) => (
          <Card
            key={title}
            className="h-full min-h-64 transition-shadow duration-200 hover:shadow-md"
          >
            <CardHeader className="gap-4">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.8} />
              </div>
              <CardTitle className="text-lg font-semibold tracking-tight">
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-6">
              <p className="text-sm leading-6 text-muted-foreground">
                {description}
              </p>
              <Link
                className={`${buttonVariants({ variant: "outline" })} mt-auto w-full justify-between`}
                href="/components"
              >
                {action}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  );
}
