import { createElement, type ReactNode } from "react";
import type { Role } from "../types/auth";
import { AccountsScreen } from "../pages/admin/AccountsPage";
import { AiServicesPage } from "../pages/admin/AiServicesPage";
import { AuditScreen } from "../pages/admin/AuditPage";
import { AdminDashboard } from "../pages/admin/DashboardPage";
import { AccountDetailPage } from "../pages/admin/AccountDetailPage";
import { AdminGamesPage } from "../pages/admin/GamesPage";
import { GameDetailPage } from "../pages/admin/GameDetailPage";
import { ServiceDetail } from "../pages/admin/ServiceDetailPage";
import { CompanionScreen } from "../pages/child/CompanionPage";
import { ChildHelp } from "../pages/child/HelpPage";
import { HomePage } from "../pages/child/HomePage";
import { ChildGamesPage } from "../pages/child/GamesPage";
import { ChildProgress } from "../pages/child/ProgressPage";
import { RewardsScreen } from "../pages/child/RewardsPage";
import { QuestHistoryPage } from "../pages/child/QuestHistoryPage";
import { TodayQuestPage } from "../pages/child/TodayQuestPage";
import { DoctorAssistantPage } from "../pages/doctor/AssistantPage";
import { DoctorChildDetailPage } from "../pages/doctor/ChildDetailPage";
import { ChildrenScreen } from "../pages/doctor/ChildrenPage";
import { DoctorDashboard } from "../pages/doctor/DashboardPage";
import { DoctorMessagesPage } from "../pages/doctor/MessagesPage";
import { MeasurementsScreen } from "../pages/doctor/MeasurementsPage";
import { DoctorMonitoringPage } from "../pages/doctor/MonitoringPage";
import { DoctorOcrPage } from "../pages/doctor/OcrPage";
import { DoctorPlanDetailPage } from "../pages/doctor/PlanDetailPage";
import { PlansScreen } from "../pages/doctor/PlansPage";
import { DoctorProgressPage } from "../pages/doctor/ProgressPage";
import { DoctorReportsPage } from "../pages/doctor/ReportsPage";
import { DoctorSessionDetailPage } from "../pages/doctor/SessionDetailPage";
import { DoctorSessionsPage } from "../pages/doctor/SessionsPage";
import { ChildProfilePage } from "../pages/parent/ChildProfilePage";
import { CompanionSettings } from "../pages/parent/CompanionSettingsPage";
import { ProgressReportsPage } from "../pages/parent/ProgressReportsPage";
import { TodayPage } from "../pages/parent/TodayPage";
import { AssistantScreen } from "../pages/shared/AssistantPage";
import { MessagesScreen } from "../pages/shared/MessagesPage";
import { NotificationsScreen } from "../pages/shared/NotificationsPage";
import { OCRScreen } from "../pages/shared/OCRPage";
import { PlanDetail } from "../pages/shared/PlanDetailPage";
import { ProfileScreen } from "../pages/shared/ProfilePage";
import { SessionDetail } from "../pages/shared/SessionDetailPage";
import { SessionsScreen } from "../pages/shared/SessionsPage";
import { SettingsScreen } from "../pages/shared/SettingsPage";
import { SupportScreen } from "../pages/shared/SupportPage";
import { SupportDetailPage } from "../pages/shared/SupportDetailPage";

export type ScreenContext = {
  role: Role;
  logout: () => void;
  refreshUnread: () => void;
};

export type ScreenEntry = {
  allowedRoles: Role[];
  render: (context: ScreenContext) => ReactNode;
};

const route = (
  allowedRoles: Role[],
  render: ScreenEntry["render"],
): ScreenEntry => ({ allowedRoles, render });

const commonScreens = (role: Role): Record<string, ScreenEntry> => ({
  notifications: route([role], ({ refreshUnread }) =>
    createElement(NotificationsScreen, { onChanged: refreshUnread }),
  ),
  profile: route([role], () => createElement(ProfileScreen)),
  settings: route([role], ({ logout }) =>
    createElement(SettingsScreen, { onLogout: logout }),
  ),
  support: route([role], () =>
    createElement(SupportScreen, { admin: role === "admin" }),
  ),
  "support-detail": route([role], () =>
    createElement(SupportDetailPage, { admin: role === "admin" }),
  ),
});

export const screens: Record<Role, Record<string, ScreenEntry>> = {
  doctor: {
    ...commonScreens("doctor"),
    home: route(["doctor"], () => createElement(DoctorDashboard)),
    children: route(["doctor"], () => createElement(ChildrenScreen)),
    "child-detail": route(["doctor"], () =>
      createElement(DoctorChildDetailPage),
    ),
    plans: route(["doctor"], () => createElement(PlansScreen)),
    "plan-detail": route(["doctor"], () =>
      createElement(DoctorPlanDetailPage),
    ),
    sessions: route(["doctor"], () => createElement(DoctorSessionsPage)),
    "session-detail": route(["doctor"], () =>
      createElement(DoctorSessionDetailPage),
    ),
    progress: route(["doctor"], () => createElement(DoctorProgressPage)),
    reports: route(["doctor"], () => createElement(DoctorReportsPage)),
    vision: route(["doctor"], () => createElement(MeasurementsScreen)),
    monitoring: route(["doctor"], () =>
      createElement(DoctorMonitoringPage),
    ),
    ocr: route(["doctor"], () => createElement(DoctorOcrPage)),
    assistant: route(["doctor"], () =>
      createElement(DoctorAssistantPage),
    ),
    messages: route(["doctor"], () => createElement(DoctorMessagesPage)),
  },
  parent: {
    ...commonScreens("parent"),
    home: route(["parent"], () => createElement(TodayPage)),
    "child-profile": route(["parent"], () =>
      createElement(ChildProfilePage),
    ),
    plans: route(["parent"], () =>
      createElement(PlanDetail, { role: "parent" }),
    ),
    sessions: route(["parent"], () => createElement(SessionsScreen)),
    "session-detail": route(["parent"], () => createElement(SessionDetail)),
    progress: route(["parent"], () =>
      createElement(ProgressReportsPage),
    ),
    ocr: route(["parent"], () => createElement(OCRScreen)),
    assistant: route(["parent"], () =>
      createElement(AssistantScreen, { role: "parent" }),
    ),
    "companion-settings": route(["parent"], () =>
      createElement(CompanionSettings),
    ),
    messages: route(["parent"], () =>
      createElement(MessagesScreen, { role: "parent" }),
    ),
  },
  child: {
    ...commonScreens("child"),
    home: route(["child"], () => createElement(HomePage)),
    session: route(["child"], () => createElement(TodayQuestPage)),
    companion: route(["child"], () => createElement(CompanionScreen)),
    games: route(["child"], () => createElement(ChildGamesPage)),
    rewards: route(["child"], () => createElement(RewardsScreen)),
    progress: route(["child"], () => createElement(ChildProgress)),
    sessions: route(["child"], () => createElement(QuestHistoryPage)),
    help: route(["child"], () => createElement(ChildHelp)),
  },
  admin: {
    ...commonScreens("admin"),
    home: route(["admin"], () => createElement(AdminDashboard)),
    accounts: route(["admin"], () => createElement(AccountsScreen)),
    "account-detail": route(["admin"], () =>
      createElement(AccountDetailPage),
    ),
    games: route(["admin"], () => createElement(AdminGamesPage)),
    "game-detail": route(["admin"], () => createElement(GameDetailPage)),
    "ai-services": route(["admin"], () => createElement(AiServicesPage)),
    "service-detail": route(["admin"], () =>
      createElement(ServiceDetail),
    ),
    "ai-audit": route(["admin"], () => createElement(AuditScreen)),
  },
};
