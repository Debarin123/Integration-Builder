interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  return (
    <div className="text-[#757575]">
      Step {currentStep} of {totalSteps}
    </div>
  );
}
