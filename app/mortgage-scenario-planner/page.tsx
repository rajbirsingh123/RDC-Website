import { CalculatorPage } from "@/components/calculators/CalculatorPage";
import { ScenarioPlanner } from "@/components/calculators/ScenarioPlanner";
import { SCENARIO_CALCULATOR } from "@/data/calculators";
import { calculatorMetadata } from "@/lib/seo/calculatorMetadata";

export const metadata = calculatorMetadata(SCENARIO_CALCULATOR);

export default function Page() {
  return (
    <CalculatorPage info={SCENARIO_CALCULATOR}>
      <ScenarioPlanner />
    </CalculatorPage>
  );
}
