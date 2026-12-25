import { CalculatorPage } from "@/components/calculators/CalculatorPage";
import { ClosingCostsCalculator } from "@/components/calculators/CostCalculators";
import { CLOSING_CALCULATOR } from "@/data/calculators";
import { calculatorMetadata } from "@/lib/seo/calculatorMetadata";

export const metadata = calculatorMetadata(CLOSING_CALCULATOR);

export default function Page() {
  return (
    <CalculatorPage info={CLOSING_CALCULATOR}>
      <ClosingCostsCalculator />
    </CalculatorPage>
  );
}
