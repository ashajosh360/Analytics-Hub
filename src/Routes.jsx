import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import Header from "components/ui/Header";
import NotFound from "pages/NotFound";
import ExecutiveEngagementOverviewDashboard from "pages/executive-engagement-overview-dashboard";
import CustomerSuccessMonitoringDashboard from "pages/customer-success-monitoring-dashboard";
import RealTimeOperationsDashboard from "pages/real-time-operations-dashboard";
import ProductAnalyticsDeepDiveDashboard from "pages/product-analytics-deep-dive-dashboard";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <Header />
        <div className="pt-20">
          <RouterRoutes>
            <Route path="/" element={<ExecutiveEngagementOverviewDashboard />} />
            <Route path="/executive-engagement-overview-dashboard" element={<ExecutiveEngagementOverviewDashboard />} />
            <Route path="/customer-success-monitoring-dashboard" element={<CustomerSuccessMonitoringDashboard />} />
            <Route path="/real-time-operations-dashboard" element={<RealTimeOperationsDashboard />} />
            <Route path="/product-analytics-deep-dive-dashboard" element={<ProductAnalyticsDeepDiveDashboard />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;