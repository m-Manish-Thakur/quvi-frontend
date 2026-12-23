import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AppErrorBoundary } from '../components/AppErrorBoundary'
import { PageLoading } from '../components/PageLoading'
import { ToastProvider } from '../components/Toast'
import { ThemeProvider } from '../lib/theme'
import { AppLayout } from './AppLayout'

const LoginPage = lazy(() =>
  import('../features/auth/LoginPage').then((module) => ({ default: module.LoginPage })),
)
const SignupPage = lazy(() =>
  import('../features/auth/SignupPage').then((module) => ({ default: module.SignupPage })),
)
const OverviewPage = lazy(() =>
  import('../features/overview/OverviewPage').then((module) => ({ default: module.OverviewPage })),
)
const AgentsPage = lazy(() =>
  import('../features/agents/AgentsPage').then((module) => ({ default: module.AgentsPage })),
)
const AgentSettingsPage = lazy(() =>
  import('../features/agents/AgentSettingsPage').then((module) => ({
    default: module.AgentSettingsPage,
  })),
)
const KnowledgeBasePage = lazy(() =>
  import('../features/documents/KnowledgeBasePage').then((module) => ({
    default: module.KnowledgeBasePage,
  })),
)
const PlaygroundPage = lazy(() =>
  import('../features/playground/PlaygroundPage').then((module) => ({
    default: module.PlaygroundPage,
  })),
)
const ConversationsPage = lazy(() =>
  import('../features/conversations/ConversationsPage').then((module) => ({
    default: module.ConversationsPage,
  })),
)
const InstallPage = lazy(() =>
  import('../features/install/InstallPage').then((module) => ({ default: module.InstallPage })),
)
const SettingsPage = lazy(() =>
  import('../features/settings/SettingsPage').then((module) => ({ default: module.SettingsPage })),
)

function page(element: ReactNode) {
  return <Suspense fallback={<PageLoading compact />}>{element}</Suspense>
}

function fullPage(element: ReactNode) {
  return <Suspense fallback={<PageLoading />}>{element}</Suspense>
}

const router = createBrowserRouter([
  { path: 'login', element: fullPage(<LoginPage />) },
  { path: 'signup', element: fullPage(<SignupPage />) },
  {
    element: <AppLayout />,
    children: [
      { index: true, element: page(<OverviewPage />) },
      { path: 'overview', element: <Navigate to="/" replace /> },
      { path: 'agents', element: page(<AgentsPage />) },
      { path: 'agents/:agentId/documents', element: page(<KnowledgeBasePage />) },
      { path: 'agents/:agentId', element: page(<AgentSettingsPage />) },
      { path: 'agents/:agentId/playground', element: page(<PlaygroundPage />) },
      { path: 'agents/:agentId/conversations', element: page(<ConversationsPage />) },
      { path: 'agents/:agentId/install', element: page(<InstallPage />) },
      { path: 'settings', element: page(<SettingsPage />) },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AppErrorBoundary>
          <RouterProvider router={router} />
        </AppErrorBoundary>
      </ToastProvider>
    </ThemeProvider>
  )
}
