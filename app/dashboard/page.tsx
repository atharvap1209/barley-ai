"use client";

import Guard from '@/components/Guard';
import Header from '@/components/Header';
import DemoInput from '@/components/DemoInput';
import UpcomingMeetings from '@/components/DashboardWidgets/UpcomingMeetings';
import IdeasMissed from '@/components/DashboardWidgets/IdeasMissed';
import CustomerCalls from '@/components/DashboardWidgets/CustomerCalls';
import CurrentProgress from '@/components/DashboardWidgets/CurrentProgress';
import RecentAnalyses from '@/components/RecentAnalyses';

export default function DashboardPage() {
  const handleNewAnalysis = () => {
    // Scroll to top or refresh input focus
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Guard>
      <div className="min-h-screen bg-neutral-50 flex flex-col">
        <Header onNewAnalysis={handleNewAnalysis} />
        
        <div className="flex-1 flex">
          {/* Sidebar */}
          <aside className="w-64 border-r border-neutral-200 bg-white p-6">
            <nav className="space-y-2">
              <button className="w-full text-left px-4 py-2.5 rounded-lg bg-black text-white font-medium flex items-center gap-3 focus-ring">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                Chats
              </button>
              <button className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-neutral-50 transition-colors text-neutral-600 flex items-center gap-3 focus-ring" tabIndex={0}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Vision Board
              </button>
            </nav>

            <div className="absolute bottom-6 left-6 right-6">
              <button className="w-full text-left px-4 py-2.5 rounded-lg hover:bg-neutral-50 transition-colors text-neutral-600 flex items-center gap-3 focus-ring" tabIndex={0}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Settings
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-6xl mx-auto px-6 py-10">
              <div className="mb-4">
                <h1 className="text-2xl font-semibold mb-1">Dashboard</h1>
                <p className="text-neutral-500">Welcome back to Barley</p>
              </div>

              {/* Demo Notice */}
              <div className="mb-6 px-4 py-3 bg-neutral-100 border border-neutral-200 rounded-lg">
                <p className="text-sm text-gray-600">
                  Demo data only. Integrations with GitHub and JIRA coming later.
                </p>
              </div>

              <div className="space-y-6">
                {/* Ask Barley Input */}
                <DemoInput />

                {/* Dashboard Widgets Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <UpcomingMeetings />
                  <IdeasMissed />
                  <CustomerCalls />
                  <CurrentProgress />
                </div>

                {/* Recent Actions - Full Width */}
                <RecentAnalyses />
              </div>
            </div>
          </main>
        </div>
      </div>
    </Guard>
  );
}
