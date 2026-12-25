import { CalculatorPage } from "@/components/calculators/CalculatorPage";
import { MortgageInsuranceCalculator } from "@/components/calculators/CostCalculators";
import { INS_CALCULATOR } from "@/data/calculators";
import { calculatorMetadata } from "@/lib/seo/calculatorMetadata";

export const metadata = calculatorMetadata(INS_CALCULATOR);

export default function Page() {
  return (
    <CalculatorPage info={INS_CALCULATOR}>
      <MortgageInsuranceCalculator />
    </CalculatorPage>
  );
}
