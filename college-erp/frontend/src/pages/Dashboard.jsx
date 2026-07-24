import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import BottomNav from "../components/BottomNav";
import RoleDashboardViews from "./RoleDashboardViews";
import ModulePage from "./ModulePage";
import AIChatbot from "./AIChatbot";
import AIAssistantWidget from "../components/AIAssistantWidget";
import AcademicsPage from "./AcademicsPage";
import AttendanceTrackerPage from "./AttendanceTrackerPage";
import PlacementPortalPage from "./PlacementPortalPage";
import LibraryCatalogPage from "./LibraryCatalogPage";
import HostelManagementPage from "./HostelManagementPage";
import AdmissionPortalPage from "./AdmissionPortalPage";
import UserProfilePage from "./UserProfilePage";
import SettingsPage from "./SettingsPage";
import AdminConsolePage from "./AdminConsolePage";

export default function Dashboard() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 font-sans transition-colors pb-16 md:pb-0">
      {/* Top Glass Sticky Navbar */}
      <Navbar onToggleSidebar={() => setIsMobileOpen(!isMobileOpen)} />

      {/* Main Layout Container */}
      <div className="flex">
        {/* Collapsible & Mobile Sidebar */}
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 max-w-7xl mx-auto">
          <Routes>
            <Route index element={<RoleDashboardViews />} />
            <Route path="ai-features/chat" element={<AIChatbot />} />
            <Route path="academics" element={<AcademicsPage />} />
            <Route path="attendance" element={<AttendanceTrackerPage />} />
            <Route path="placement" element={<PlacementPortalPage />} />
            <Route path="library" element={<LibraryCatalogPage />} />
            <Route path="hostel" element={<HostelManagementPage />} />
            <Route path="admission" element={<AdmissionPortalPage />} />
            <Route path="profile" element={<UserProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="admin" element={<AdminConsolePage />} />
            <Route path=":moduleKey" element={<ModulePage />} />
          </Routes>
        </main>
      </div>

      {/* Floating AI Assistant Copilot Widget */}
      <AIAssistantWidget />

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

