import { CalculatorPage } from "@/components/calculators/CalculatorPage";
import { LandTransferTaxCalculator } from "@/components/calculators/CostCalculators";
import { LTT_CALCULATOR } from "@/data/calculators";
import { calculatorMetadata } from "@/lib/seo/calculatorMetadata";

export const metadata = calculatorMetadata(LTT_CALCULATOR);

export default function Page() {
  return (
    <CalculatorPage info={LTT_CALCULATOR}>
      <LandTransferTaxCalculator />
    </CalculatorPage>
  );
}
