"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Check, CircleHelp, Layers3 } from "lucide-react";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 border-b pb-10 last:border-0">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

function SampleCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-10 sm:px-8 lg:py-14">
        <header className="flex flex-col gap-5 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Layers3 className="size-4" /> UI library
            </div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Components
            </h1>
            <p className="mt-3 text-muted-foreground">
              A working preview of the shadcn components installed in this
              project, using the default neutral theme.
            </p>
          </div>
          <Badge variant="outline">shadcn/ui · 63 components</Badge>
        </header>

        <Section title="Actions" description="Buttons and status badges.">
          <SampleCard title="Button variants" description="Available styles and sizes.">
            <div className="flex flex-wrap items-center gap-2">
              <Button>Continue</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Delete</Button>
              <Button variant="link">Text link</Button>
              <Button size="icon" variant="outline" aria-label="Help">
                <CircleHelp />
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">In progress</Badge>
              <Badge variant="outline">Draft</Badge>
              <Badge variant="destructive">Needs attention</Badge>
            </div>
          </SampleCard>
        </Section>

        <Section title="Form controls" description="Inputs, choices, and range controls.">
          <div className="grid gap-4 md:grid-cols-2">
            <SampleCard title="Text fields" description="Input and multiline text area.">
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="component-email">Email address</Label>
                  <Input id="component-email" type="email" placeholder="you@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="component-message">Message</Label>
                  <Textarea id="component-message" placeholder="Write a short message…" />
                </div>
              </div>
            </SampleCard>
            <SampleCard title="Choices" description="Checkbox, switch, and slider.">
              <div className="grid gap-5">
                <label className="flex items-center gap-3 text-sm">
                  <Checkbox defaultChecked />
                  Send me product updates
                </label>
                <div className="flex items-center justify-between gap-4">
                  <Label htmlFor="component-notifications">Notifications</Label>
                  <Switch id="component-notifications" defaultChecked />
                </div>
                <div className="grid gap-3">
                  <div className="flex justify-between text-sm">
                    <Label htmlFor="component-volume">Volume</Label>
                    <span className="text-muted-foreground">65%</span>
                  </div>
                  <Slider id="component-volume" defaultValue={[65]} max={100} step={1} />
                </div>
              </div>
            </SampleCard>
          </div>
        </Section>

        <Section title="Surfaces and navigation" description="Cards, tabs, and expandable content.">
          <div className="grid gap-4 md:grid-cols-2">
            <SampleCard title="Tabs" description="Switch between related views.">
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-4 text-muted-foreground">
                  Your project is ready to go.
                </TabsContent>
                <TabsContent value="activity" className="pt-4 text-muted-foreground">
                  Recent activity will appear here.
                </TabsContent>
                <TabsContent value="settings" className="pt-4 text-muted-foreground">
                  Manage project preferences.
                </TabsContent>
              </Tabs>
            </SampleCard>
            <SampleCard title="Accordion" description="Reveal details when needed.">
              <Accordion defaultValue={[]}>
                <AccordionItem value="first">
                  <AccordionTrigger>Can I customize these components?</AccordionTrigger>
                  <AccordionContent>
                    Yes. The component source lives in the project, so you can
                    adapt it to your app.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="second">
                  <AccordionTrigger>Which theme is active?</AccordionTrigger>
                  <AccordionContent>
                    The default neutral shadcn theme with light and dark tokens.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </SampleCard>
          </div>
        </Section>

        <Section title="Feedback and loading" description="Alerts, progress, and loading placeholders.">
          <div className="grid gap-4 md:grid-cols-2">
            <SampleCard title="Alert" description="A clear message with an optional icon.">
              <Alert>
                <Check />
                <AlertTitle>Changes saved</AlertTitle>
                <AlertDescription>Your workspace preferences are up to date.</AlertDescription>
              </Alert>
              <div className="mt-5 grid gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Uploading files</span>
                  <span className="text-muted-foreground">72%</span>
                </div>
                <Progress value={72} />
              </div>
              <Separator className="my-5" />
              <div className="flex items-center gap-3">
                <Avatar><AvatarFallback>UI</AvatarFallback></Avatar>
                <div className="grid gap-2">
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-44" />
                </div>
                <Spinner className="ml-auto" />
              </div>
            </SampleCard>
            <SampleCard title="Status card" description="A compact card with a clear next action.">
              <div className="flex items-start gap-3">
                <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <Check className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">Your setup is complete</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    You can start building with the components above.
                  </p>
                </div>
              </div>
              <Button className="mt-5 w-full" variant="outline">Explore components</Button>
            </SampleCard>
          </div>
        </Section>
      </div>
    </main>
  );
}
