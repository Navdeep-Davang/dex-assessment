import { useState } from 'react';
import { 
  Sparkles, 
  GitBranch, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Github, 
  Mail, 
  Monitor, 
  Menu, 
  X,
  Cpu,
  Zap,
  Code
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeatureTab, setActiveFeatureTab] = useState(0);
  const [demoTasks, setDemoTasks] = useState([
    { id: 1, text: 'Refactor user auth context', status: 'pending', duration: '2h', priority: 'High' },
    { id: 2, text: 'Configure Web3 RPC endpoints', status: 'pending', duration: '1h', priority: 'Medium' },
    { id: 3, text: 'Design landing page mockup', status: 'pending', duration: '3h', priority: 'High' },
    { id: 4, text: 'Setup CRUD express routes', status: 'pending', duration: '4h', priority: 'Low' },
  ]);
  const [isAiOptimizing, setIsAiOptimizing] = useState(false);
  const [optimizerMessage, setOptimizerMessage] = useState('Click to run Dex AI Scheduler');

  // Interactive Scheduler Demo
  const runAiOptimizer = () => {
    if (isAiOptimizing) return;
    setIsAiOptimizing(true);
    setOptimizerMessage('Dex AI analyzing code complexity & priority...');
    
    setTimeout(() => {
      setOptimizerMessage('Dex AI re-ordering tasks for maximum developer flow...');
      setTimeout(() => {
        // Reorder tasks based on priority and optimize status
        const optimized = [...demoTasks].sort((a, b) => {
          const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
          return priorityWeight[b.priority as keyof typeof priorityWeight] - priorityWeight[a.priority as keyof typeof priorityWeight];
        }).map(t => ({ ...t, status: 'optimized' }));
        
        setDemoTasks(optimized);
        setIsAiOptimizing(false);
        setOptimizerMessage('Schedule optimized! 🔥 Flow state unlocked.');
      }, 1200);
    }, 1200);
  };

  const featureTabs = [
    {
      title: "AI Prioritization",
      icon: Sparkles,
      desc: "Dex AI reads your ticket backlog and automatically estimates, groups, and assigns priorities to prevent developer burnout.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Git Hook Sync",
      icon: GitBranch,
      desc: "Automatically links your commits, branch creations, and PRs back to tasks, keeping your dashboard updated without manual inputs.",
      color: "from-indigo-500 to-purple-600"
    },
    {
      title: "Calendar Blocking",
      icon: Calendar,
      desc: "Instantly syncs with Google Calendar or Outlook to protect code block sessions, automatically rejecting meetings during deep focus hours.",
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white overflow-x-hidden">
      {/* HEADER SECTION */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Sparkles className="h-5 w-5 text-white animate-pulse" />
              </div>
              <span className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400 tracking-tight">
                DexPlanner
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
              <a href="#interactive-demo" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Interactive Demo</a>
              <a href="#contact" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Contact</a>
            </nav>

            <div className="hidden md:flex items-center">
              <button className="relative group inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium rounded-xl group bg-gradient-to-br from-blue-600 to-purple-500 text-white hover:text-white focus:ring-4 focus:outline-none focus:ring-blue-800">
                <span className="relative px-5 py-2 transition-all ease-in duration-75 bg-slate-950 rounded-xl group-hover:bg-opacity-0">
                  Launch App
                </span>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-900 bg-slate-950 px-4 pt-2 pb-6 space-y-3">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
            >
              Features
            </a>
            <a 
              href="#interactive-demo" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
            >
              Interactive Demo
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-slate-400 hover:text-white hover:bg-slate-900"
            >
              Contact
            </a>
            <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 px-4 rounded-xl font-medium shadow-lg shadow-blue-500/10">
              Launch App
            </button>
          </div>
        )}
      </header>

      {/* HERO / PRODUCT DESCRIPTION SECTION */}
      <section className="relative pt-12 pb-20 sm:pt-20 sm:pb-32 overflow-hidden">
        {/* Abstract Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[350px] h-[350px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-xs sm:text-sm font-semibold mb-6 shadow-inner">
              <Zap className="h-4 w-4 fill-blue-500/20 text-blue-400" />
              <span>Next-Gen Task Scheduler for Devs</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-6">
              Unlock Pure Flow State with{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400">
                DexPlanner
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-400 leading-relaxed mb-10 max-w-2xl mx-auto">
              DexPlanner connects with your code repository, integrates with calendars, and dynamically reorders developer ticket backlogs using AI. Say goodbye to manual scheduling forever.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#interactive-demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all transform hover:-translate-y-0.5"
              >
                <span>Try Demo Simulator</span>
                <ArrowRight className="h-5 w-5" />
              </a>
              <a 
                href="#features"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 font-semibold px-8 py-3.5 rounded-xl transition-all"
              >
                <span>Explore Features</span>
              </a>
            </div>
          </div>

          {/* DYNAMIC PRODUCT INTERACTIVE MOCKUP */}
          <div className="mt-16 sm:mt-24 relative rounded-2xl border border-slate-850 bg-slate-900/40 p-4 sm:p-6 shadow-2xl backdrop-blur-sm max-w-5xl mx-auto">
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            
            {/* Mockup Toolbar Header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-2">
                <div className="h-3.5 w-3.5 rounded-full bg-rose-500/80" />
                <div className="h-3.5 w-3.5 rounded-full bg-amber-500/80" />
                <div className="h-3.5 w-3.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-500 hidden sm:inline">dexplanner-live-dashboard.app</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1 text-xs text-slate-400">
                  <Monitor className="h-3.5 w-3.5 text-blue-500" />
                  <span>Desktop Mode</span>
                </div>
              </div>
            </div>

            {/* Inner Dashboard Mockup Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-3 space-y-4">
                <div className="bg-slate-950/70 border border-slate-900 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-sm mb-3">
                    <Cpu className="h-4 w-4" />
                    <span>DEX AI ENGINE</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    AI agent is active on repository branches. Click below to simulate context scheduling.
                  </p>
                  <button 
                    onClick={runAiOptimizer}
                    disabled={isAiOptimizing}
                    className={`w-full text-xs font-semibold py-2.5 px-3 rounded-lg border flex items-center justify-center gap-1.5 transition-all ${
                      isAiOptimizing 
                      ? 'bg-blue-900/30 border-blue-500/30 text-blue-400 cursor-not-allowed'
                      : 'bg-blue-600/10 hover:bg-blue-600/20 border-blue-500/30 hover:border-blue-500/50 text-blue-400'
                    }`}
                  >
                    <Sparkles className={`h-3.5 w-3.5 ${isAiOptimizing ? 'animate-spin' : ''}`} />
                    <span>Optimize Backlog</span>
                  </button>
                  <div className="mt-3 text-[10px] font-mono text-center text-slate-500">
                    {optimizerMessage}
                  </div>
                </div>

                <div className="hidden lg:block bg-slate-950/70 border border-slate-900 rounded-xl p-4">
                  <h4 className="text-xs font-bold text-slate-400 mb-2">Connected Channels</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1.5"><Code className="h-3 w-3" /> GitHub Hook</span>
                      <span className="text-emerald-500">Connected</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> Google Cal</span>
                      <span className="text-emerald-500">Connected</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Area */}
              <div id="interactive-demo" className="lg:col-span-9 space-y-4">
                <div className="bg-slate-950/70 border border-slate-900 rounded-xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3.5 mb-4">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-200">Interactive Sprint Backlog</h3>
                      <p className="text-xs text-slate-500">Watch the AI dynamic scheduler re-order task blocks</p>
                    </div>
                    <span className="text-[11px] font-mono bg-blue-500/10 border border-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full">
                      Sprint #14
                    </span>
                  </div>

                  {/* Task list container */}
                  <div className="space-y-2.5">
                    {demoTasks.map((task, idx) => (
                      <div 
                        key={task.id} 
                        className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 p-3 rounded-xl border transition-all ${
                          task.status === 'optimized' 
                          ? 'bg-blue-950/10 border-blue-500/20' 
                          : 'bg-slate-900/60 border-slate-850'
                        }`}
                      >
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${
                            task.status === 'optimized' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-850 text-slate-500'
                          }`}>
                            <span className="text-xs font-mono font-bold">{idx + 1}</span>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-slate-200">{task.text}</p>
                            <span className="text-[10px] text-slate-500 font-mono">ID: {task.id}09fd • Duration: {task.duration}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 sm:ml-auto w-full sm:w-auto justify-end">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                            task.priority === 'High' 
                            ? 'bg-rose-500/10 text-rose-400' 
                            : task.priority === 'Medium' 
                            ? 'bg-amber-500/10 text-amber-400'
                            : 'bg-slate-800 text-slate-400'
                          }`}>
                            {task.priority} Priority
                          </span>
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                            task.status === 'optimized'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-slate-800 text-slate-500'
                          }`}>
                            {task.status === 'optimized' ? '✓ AI Sorted' : 'Draft'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Optimization alert box */}
                  <div className="mt-5 p-3.5 bg-gradient-to-r from-blue-950/10 to-indigo-950/10 border border-blue-900/30 rounded-xl flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-300">How to test this live dashboard:</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                        Click the &quot;Optimize Backlog&quot; button in the sidebar on the left. The scheduling algorithm automatically prioritizes tasks by urgency, resource constraints, and coding duration, restructuring your queue in real time.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION (3 Features requirement) */}
      <section id="features" className="py-20 sm:py-28 border-t border-slate-900 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              Everything Needed for Developer Productivity
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Say goodbye to administrative chore loops. Built by engineers, for developers, engineered for code flow.
            </p>
          </div>

          {/* Interactive features explorer (Three Features requirement) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featureTabs.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveFeatureTab(index)}
                  className={`cursor-pointer text-left p-6 sm:p-8 rounded-2xl border transition-all ${
                    activeFeatureTab === index 
                    ? 'bg-slate-900 border-blue-500/40 shadow-xl shadow-blue-500/5' 
                    : 'bg-slate-900/40 border-slate-900 hover:border-slate-850'
                  }`}
                >
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${item.color} flex items-center justify-center shadow-lg mb-6`}>
                    <IconComp className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-slate-200">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                    <span>Explore details</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Feature details spotlight showcase */}
          <div className="mt-12 bg-slate-900/30 border border-slate-900 rounded-2xl p-6 sm:p-10 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold text-blue-500 tracking-wider uppercase">Spotlight Feature</span>
                <h3 className="text-xl sm:text-2xl font-black mt-2 mb-4 text-slate-200">
                  {featureTabs[activeFeatureTab].title} Deep Dive
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                  {featureTabs[activeFeatureTab].desc} Integrated with secure protocols and configured inside our unified, lightweight system. Works out-of-the-box in under 5 minutes without altering any of your developer keys or secrets.
                </p>
                <ul className="space-y-2.5">
                  <li className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                    <span>Real-time adaptive machine-learning prioritization</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                    <span>Extremely low latency sync speeds (&lt;1s callbacks)</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="h-4.5 w-4.5 text-blue-500 shrink-0" />
                    <span>Compliant with standard enterprise OAuth2 protocol gates</span>
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className={`h-48 w-48 sm:h-60 sm:w-40 rounded-full blur-[70px] bg-gradient-to-br ${featureTabs[activeFeatureTab].color} opacity-20 absolute`} />
                <div className="relative border border-slate-800 bg-slate-950 p-6 rounded-2xl flex flex-col items-center shadow-lg w-full max-w-[280px]">
                  <Sparkles className="h-10 w-10 text-indigo-400 animate-pulse mb-4" />
                  <div className="text-center">
                    <span className="text-xs text-slate-500 font-mono block mb-1">DEX INTEGRITY SHIELD</span>
                    <span className="text-sm font-bold text-slate-200">100% Secure Flow</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-900 w-full text-center">
                    <span className="text-[10px] font-mono text-emerald-500 block">✓ LATEST BUILD PASSING</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 bg-slate-950 border-t border-slate-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4">
            Interested in Unlocking Developer Flow?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto mb-8">
            DexPlanner is currently in open beta. Send us your inquiry or register below to get custom priority integration access for your team.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="max-w-md mx-auto space-y-3">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input 
                type="email" 
                placeholder="Enter your engineer email..." 
                className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-200"
                required
              />
              <button 
                type="submit"
                className="w-full sm:w-auto shrink-0 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all"
              >
                Join Open Beta
              </button>
            </div>
            <p className="text-[10px] text-slate-500">
              No spam. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER SECTION (Footer with Contact Information requirement) */}
      <footer className="border-t border-slate-900 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">DexPlanner</span>
              </div>
              <p className="text-[11px] text-slate-500 max-w-xs leading-relaxed">
                Empowering dev teams worldwide by removing scheduling chore loops using secure context-aware prioritization algorithms.
              </p>
            </div>
            
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Contact Information</h4>
              <ul className="space-y-2 text-[11px] text-slate-500">
                <li className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
                  <Mail className="h-3.5 w-3.5 text-blue-500" />
                  <span>support@dexplanner.io</span>
                </li>
                <li className="flex items-center gap-1.5 hover:text-slate-400 transition-colors">
                  <Mail className="h-3.5 w-3.5 text-blue-500" />
                  <span>inquiries@dexplanner.io</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Legal & Security</h4>
              <p className="text-[11px] text-slate-500 mb-2 leading-relaxed">
                Our application integrates securely with Web3 keys and Smart Contracts, running entirely client-side or on sandbox environments.
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="h-4 w-4 text-blue-500" />
                <span>HIPAA & SOC2 Compliant</span>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <p className="text-[10px] text-slate-500">
              © {new Date().getFullYear()} DexPlanner, Inc. All rights reserved. Built as a standard assessment project in TypeScript.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-slate-500 hover:text-slate-400 transition-colors"><Github className="h-4 w-4" /></a>
              <span className="text-slate-800">|</span>
              <span className="text-[10px] text-slate-500">v1.0.0 Stable</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
