import { HomeClient } from "@/components/HomeClient";
import { categories } from "@/lib/categories";
import { calculators } from "@/lib/calculators/registry";

export default function Home() {
  return <HomeClient categories={categories} calculators={calculators} />;
}
