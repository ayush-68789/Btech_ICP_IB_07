import React, { useLayoutEffect } from 'react';
import { useEstimation } from '../context/EstimationContext';
import StepWizardBar from '../components/layout/StepWizardBar';
import ConsumptionInput from '../components/consumption/ConsumptionInput';
import TargetCoverageSelector from '../components/consumption/TargetCoverageSelector';
import SystemSizingSummary from '../components/consumption/SystemSizingSummary';
import RoofVerificationMap from '../components/map/RoofVerificationMap';
import PanelSpecSelector from '../components/panels/PanelSpecSelector';
import ReportDashboard from '../components/report/ReportDashboard';

export default function Estimate() {
  const { currentStep } = useEstimation();

  useLayoutEffect(() => {
    const scrollToTopImmediately = () => {
      const root = document.scrollingElement;
      const html = document.documentElement;
      const previousScrollBehavior = html.style.scrollBehavior;

      // The app enables smooth scrolling globally. Disable it for this reset so
      // the long report cannot leave the wizard viewport mid-scroll.
      html.style.scrollBehavior = 'auto';
      if (root) root.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      html.style.scrollBehavior = previousScrollBehavior;
    };

    scrollToTopImmediately();
    const frameId = window.requestAnimationFrame(scrollToTopImmediately);
    return () => window.cancelAnimationFrame(frameId);
  }, [currentStep]);

  return (
    <div className="min-h-screen bg-[#E0F2FE] flex flex-col">
      {/* Top Stepper Indicator */}
      <StepWizardBar />

      {/* Main Wizard Step Container */}
      <main className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {currentStep === 1 && <ConsumptionInput />}
          {currentStep === 2 && <TargetCoverageSelector />}
          {currentStep === 3 && <SystemSizingSummary />}
          {currentStep === 4 && <RoofVerificationMap />}
          {currentStep === 5 && <PanelSpecSelector />}
          {currentStep === 6 && <ReportDashboard />}
        </div>
      </main>
    </div>
  );
}
