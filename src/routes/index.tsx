import { createFileRoute } from "@tanstack/react-router";
import { BackgroundFX, CursorSparkle } from "@/components/love/BackgroundFX";
import {
  Hero,
  Timeline,
  Gallery,
  Poetry,
  Reasons,
  Constellation,
  Letters,
  Meaning,
  Dreams,
  Promise as PromiseSection,
} from "@/components/love/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seven Months, A Thousand Lifetimes — For Siremi ❤️" },
      {
        name: "description",
        content:
          "A digital love letter to my wife Siremi — celebrating seven beautiful months since 26 November 2025.",
      },
      { property: "og:title", content: "Seven Months, A Thousand Lifetimes — For Siremi" },
      {
        property: "og:description",
        content:
          "Since 26 November 2025, every day has been teaching me a new meaning of love.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <BackgroundFX />
      <CursorSparkle />
      <Hero />
      <Timeline />
      <Gallery />
      <Poetry />
      <Reasons />
      <Constellation />
      <Letters />
      <Meaning />
      <Dreams />
      <PromiseSection />
    </main>
  );
}
