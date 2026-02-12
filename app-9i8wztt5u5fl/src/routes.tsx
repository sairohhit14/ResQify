import type { ReactNode } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DisasterReportPage from './pages/DisasterReportPage';
import MapDashboardPage from './pages/MapDashboardPage';
import ResourceManagementPage from './pages/ResourceManagementPage';
import VolunteerTaskPage from './pages/VolunteerTaskPage';
import VolunteerRegistrationPage from './pages/VolunteerRegistrationPage';
import TaskManagementPage from './pages/TaskManagementPage';
import AuthorityDashboardPage from './pages/AuthorityDashboardPage';
import AdminPage from './pages/AdminPage';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <LandingPage />,
    visible: true,
  },
  {
    name: 'Login',
    path: '/login',
    element: <LoginPage />,
    visible: false,
  },
  {
    name: 'Report Disaster',
    path: '/report',
    element: <DisasterReportPage />,
    visible: true,
  },
  {
    name: 'Live Map',
    path: '/map',
    element: <MapDashboardPage />,
    visible: true,
  },
  {
    name: 'Resources',
    path: '/resources',
    element: <ResourceManagementPage />,
    visible: true,
  },
  {
    name: 'Tasks',
    path: '/tasks',
    element: <VolunteerTaskPage />,
    visible: true,
  },
  {
    name: 'Become a Volunteer',
    path: '/volunteer/register',
    element: <VolunteerRegistrationPage />,
    visible: true,
  },
  {
    name: 'Manage Tasks',
    path: '/manage-tasks',
    element: <TaskManagementPage />,
    visible: false,
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: <AuthorityDashboardPage />,
    visible: true,
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <AdminPage />,
    visible: false,
  },
];

export default routes;
