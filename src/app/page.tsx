import { AboutPrinciples } from "@/components/home/AboutPrinciples";
import { DirectionsConditions } from "@/components/home/DirectionsConditions";
import { ExerciseLibrary } from "@/components/home/ExerciseLibrary";
import { Hero } from "@/components/home/Hero";
import { KnowledgeBase } from "@/components/home/KnowledgeBase";
import { Professionals } from "@/components/home/Professionals";
import { QuickBrowse } from "@/components/home/QuickBrowse";
import { Students } from "@/components/home/Students";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <QuickBrowse />
      <ExerciseLibrary />
      <DirectionsConditions />
      <KnowledgeBase />
      <Professionals />
      <Students />
      <AboutPrinciples />
    </main>
  );
}
