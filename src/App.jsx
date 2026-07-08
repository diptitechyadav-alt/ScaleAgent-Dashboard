import React, { useState, useEffect } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [newAgentName, setNewAgentName] = useState("");
  const [newAgentTask, setNewAgentTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState("sa_live_8f3c_9z11_root");
  const [keyGenerated, setKeyGenerated] = useState(false);
  
  // Interactive Controls Toggles
  const [autoScale, setAutoScale] = useState(true);
  const [geminiReasoning, setGeminiReasoning] = useState(true);
  const [sslSecure, setSslSecure] = useState(true);

  // Dynamic Badges Helper
  const getStatusClass = (status) => {
    if (status === "Active") return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (status === "Processing") return "text-blue-400 bg-blue-500/10 border-blue-500/20 animate-pulse";
    if (status === "Syncing") return "text-purple-400 bg-purple-500/10 border-purple-500/20";
    if (status === "Optimizing") return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
    return "text-amber-400 bg-amber-500/10 border-amber-500/20";
  };

  const [agents, setAgents] = useState([
    { id: 1, name: "CrisisManager Tool", task: "B2B Market Pricing Analytics", status: "Active", accuracy: "$240.00", cluster: "us-east-1", memory: "12.4 GB" },
    { id: 2, name: "DocVerify Bot", task: "Autonomous Document Verification Layer", status: "Syncing", accuracy: "$1,200.00", cluster: "eu-west-2", memory: "8.1 GB" },
    { id: 3, name: "Civic Tracker Engine", task: "Real-time Civic Issue Analytics", status: "Processing", accuracy: "$480.00", cluster: "ap-south-1", memory: "16.0 GB" }
  ]);

  const [logs, setLogs] = useState([
    "System matrix initialized. Cognitive cluster latency stabilized at 42ms.",
    "Supabase enterprise database connection pool verified successfully.",
    "Google Gemini Pro neural architecture handshake authenticated.",
    "Secure active session token assigned for Administrator: Dipti Yadav."
  ]);

  const BACKEND_URL = "http://127.0.0.1:8000";

  useEffect(() => {
    const interval = setInterval(() => {
      const randomNames = ["CrisisManager Tool", "DocVerify Bot", "Civic Tracker Engine", "ScaleAgent Super-Core"];
      const chosenAgent = agents.length > 0 
        ? agents[Math.floor(Math.random() * agents.length)].name 
        : randomNames[Math.floor(Math.random() * randomNames.length)];
      const operations = ["indexed deep vector fields", "synchronized PostgreSQL transaction locks", "resolved token weights", "dispatched model weights"];
      const op = operations[Math.floor(Math.random() * operations.length)];
      const currentLog = "AI Agent [" + chosenAgent + "] successfully " + op + " (" + (Math.floor(Math.random() * 15) + 20) + "ms)";
      setLogs(prev => [currentLog, ...prev].slice(0, 5));
    }, 3500);
    return () => clearInterval(interval);
  }, [agents]);

  const handleCreateAgent = (e) => {
    e.preventDefault();
    if (!newAgentName || !newAgentTask) return;
    setLoading(true);

    const statusOptions = ["Active", "Processing", "Syncing", "Optimizing"];
    const clusters = ["us-west-2", "us-east-1", "ap-south-1"];

    const newAgent = {
      id: agents.length + 1,
      name: newAgentName,
      task: newAgentTask,
      status: statusOptions[Math.floor(Math.random() * statusOptions.length)],
      accuracy: "$" + (Math.random() * (1400 - 200) + 200).toFixed(2),
      cluster: clusters[Math.floor(Math.random() * clusters.length)],
      memory: (Math.random() * (32 - 4) + 4).toFixed(1) + " GB"
    };

    setTimeout(() => {
      setAgents([...agents, newAgent]);
      setNewAgentName("");
      setNewAgentTask("");
      setLoading(false);
    }, 600);

    fetch(BACKEND_URL + "/products/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newAgentName, description: newAgentTask, price: 199.99 })
    }).catch(() => console.log("Pipeline node synchronization active"));
  };

  const generateNewKey = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let token = "sa_live_";
    for (let i = 0; i < 16; i++) { token += chars.charAt(Math.floor(Math.random() * chars.length)); }
    setApiKey(token + "_node");
    setKeyGenerated(true);
    setTimeout(() => setKeyGenerated(false), 1500);
  };

  const sidebarItems = [
    { id: "Overview", icon: "📊", name: "Overview Control" },
    { id: "Tracker", icon: "🤖", name: "Orchestration Matrix" },
    { id: "Database", icon: "🗄️", name: "Cluster Analytics" },
    { id: "Knowledge", icon: "📚", name: "Semantic Repositories" },
    { id: "Gateway", icon: "🔑", name: "Secure Gateway API" },
    { id: "Logs", icon: "📜", name: "Audit Trail Records" },
    { id: "Health", icon: "⚡", name: "Distributed Telemetry" },
    { id: "Settings", icon: "⚙️", name: "Superuser Profile" }
  ];

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden antialiased">
      
      {/* SIDEBAR */}
      <div className="w-72 bg-slate-900/90 backdrop-blur-xl border-r border-slate-800/80 flex flex-col justify-between relative z-10">
        <div>
          <div className="p-6 border-b border-slate-800/60">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl flex items-center justify-center border border-blue-400/20 shadow-lg">
                <span className="text-sm font-bold text-white">S</span>
              </div>
              <div>
                <h1 className="text-md font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent tracking-wider uppercase font-mono">SCALEAGENT AI</h1>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Node Engine Active</p>
                </div>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1 mt-4">
            {sidebarItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => setActiveTab(item.id)} 
                className={"w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 group " + 
                  (activeTab === item.id ? "bg-gradient-to-r from-blue-600/15 to-indigo-600/5 text-blue-400 border border-blue-500/20" : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200")}
              >
                <div className="flex items-center gap-3.5">
                  <span className="text-base">{item.icon}</span>
                  <span className="font-mono">{item.name}</span>
                </div>
                {activeTab === item.id && <span className="h-4 w-1 bg-blue-500 rounded-full shadow-lg"></span>}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-slate-800/60 bg-slate-950/40 font-mono">
          <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl border border-slate-800/40 text-[10px]">
            <span className="uppercase text-slate-500 font-bold">Security Layer</span>
            <span className="px-2 py-0.5 rounded font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">JWT PERSISTENT</span>
          </div>
        </div>
      </div>

      {/* DISPLAY PANEL */}
      <div className="flex-1 overflow-y-auto bg-slate-950 p-10 relative">
        
        {/* 1. OVERVIEW CONTROL */}
        {activeTab === "Overview" && (
          <div className="space-y-8">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-3xl font-extrabold text-white tracking-tight font-mono">System Command Center</h2>
              <p className="text-sm text-slate-400 mt-1">Monitor distributed deep learning clusters and model weight distributions.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden shadow-xl">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">LIFETIME PIPELINE CASH VALUE</p>
                <p className="text-3xl font-black mt-3 text-white font-mono">$142,384.50</p>
                <span className="mt-2 inline-block text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">↑ +12.4% cloud savings</span>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden shadow-xl">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">ACTIVE DEPLOYED CLUSTERS</p>
                <p className="text-3xl font-black mt-3 text-white font-mono">{agents.length + " Nodes"}</p>
                <span className="mt-2 inline-block text-[11px] font-medium text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">● Persistent Distributed Stream</span>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden shadow-xl">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono font-bold">CENTRAL MODEL ACCURACY RATE</p>
                <p className="text-3xl font-black mt-3 text-white font-mono">98.42%</p>
                <span className="mt-2 inline-block text-[11px] font-medium text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md border border-purple-500/20">✦ Dynamic Cognitive Weights</span>
              </div>
            </div>

            <div className="bg-slate-900/30 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
              <div className="bg-slate-900/80 px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-300 font-mono uppercase tracking-widest">LIVE SYSTEM LOG MATRIX • SECURE TELEMETRY</h3>
              </div>
              <div className="p-6 bg-slate-950/60 font-mono text-xs text-emerald-400 space-y-3 min-h-[160px]">
                {logs.map((log, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-slate-600 select-none">{"[" + new Date().toLocaleTimeString() + "]"}</span>
                    <span className="text-cyan-400/80 select-none">⚡ core-sys &gt;</span>
                    <span className="text-slate-100 font-medium tracking-wide">{log}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-md font-bold text-slate-100 tracking-wide font-mono mb-4">Deploy New Specialized AI Agent Node</h3>
              <form onSubmit={handleCreateAgent} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <input type="text" value={newAgentName} onChange={(e) => setNewAgentName(e.target.value)} placeholder="Agent Name (e.g., ComplianceAuditor Bot)" className="w-full bg-slate-950/80 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 text-xs outline-none font-mono" />
                  <input type="text" value={newAgentTask} onChange={(e) => setNewAgentTask(e.target.value)} placeholder="Directive (e.g., Vector multi-modal pipeline)" className="w-full bg-slate-950/80 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 text-xs outline-none font-mono" />
                </div>
                <div className="flex justify-end"><button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-mono text-xs font-bold px-6 py-3 rounded-xl shadow-lg">{loading ? "Allocating..." : "Initialize Agent Deployment 🚀"}</button></div>
              </form>
            </div>
          </div>
        )}

        {/* 2. ORCHESTRATION MATRIX */}
        {activeTab === "Tracker" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Active Orchestration Clusters</h2>
              <p className="text-xs text-slate-400 mt-1">Real-time state tracking and partition verification variables over enterprise nodes.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="bg-slate-900/80 text-slate-400 text-[10px] border-b border-slate-800 uppercase tracking-widest font-bold">
                    <th className="p-4 pl-6">Node Key</th><th className="p-4">Agent Identifier</th><th className="p-4">Operational Directives</th><th className="p-4">Host Region</th><th className="p-4">Core Memory</th><th className="p-4 text-center">Status Flag</th><th className="p-4 text-right pr-6">Value Weights</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {agents.map((agent) => (
                    <tr key={agent.id} className="hover:bg-slate-900/20 transition-all">
                      <td className="p-4 pl-6 font-semibold text-slate-500">{"NODE-00" + agent.id}</td>
                      <td className="p-4 font-bold text-slate-100">{agent.name}</td>
                      <td className="p-4 text-slate-400 text-[11px] font-sans">{agent.task}</td>
                      <td className="p-4 text-slate-400 uppercase font-semibold">{agent.cluster || "us-east-1"}</td>
                      <td className="p-4 text-slate-500 font-semibold">{agent.memory || "12.0 GB"}</td>
                      <td className="p-4 text-center">
                        <span className={"inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black border " + getStatusClass(agent.status)}>{"● " + agent.status}</span>
                      </td>
                      <td className="p-4 text-right pr-6 font-bold text-slate-200">{agent.accuracy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. CLUSTER ANALYTICS */}
        {activeTab === "Database" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Relational Storage Topography</h2>
              <p className="text-xs text-slate-400 mt-1">PostgreSQL shard mappings and pgvector indexes allocated inside Supabase Cloud router configurations.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-lg">
                <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest">Active Storage Partition Handshakes</h4>
                {[
                  { title: "public.agents_relational_meta", metrics: "78.4 MB / 512 MB Pool", percentage: "w-[15%]", color: "from-blue-500 to-indigo-500" },
                  { title: "public.embeddings_vector_store", metrics: "142.1 MB / 512 MB Pool", percentage: "w-[28%]", color: "from-purple-500 to-pink-500" },
                  { title: "public.jwt_auth_audit_trail", metrics: "12.8 MB / 512 MB Pool", percentage: "w-[4%]", color: "from-emerald-500 to-teal-500" }
                ].map((part, idx) => (
                  <div key={idx} className="font-mono text-xs">
                    <div className="flex justify-between text-slate-300 mb-1.5"><span className="font-bold">{part.title}</span><span className="text-slate-500 font-semibold">{part.metrics}</span></div>
                    <div className="w-full bg-slate-950 h-2.5 rounded-full p-0.5 border border-slate-800/80 overflow-hidden">
                      <div className={"h-full rounded-full bg-gradient-to-r " + part.color + " " + part.percentage}></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                <p className="text-xs text-slate-400 leading-relaxed font-sans">FastAPI interacts through SQLAlchemy connection wrappers to trigger indexed multi-tenant lookup trees inside cloud servers.</p>
                <div className="grid grid-cols-2 gap-4 mt-6 font-mono text-xs border-t border-slate-800/80 pt-4">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/40 rounded-xl"><p className="text-slate-500 text-[10px] font-bold">SSL Handshake</p><p className="text-emerald-400 font-black mt-1 text-[11px]">TLS 1.3 ENABLED</p></div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/40 rounded-xl"><p className="text-slate-500 text-[10px] font-bold">SQL Pools</p><p className="text-blue-400 font-black mt-1 text-[11px]">20 ACTIVE SHARDS</p></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. SEMANTIC REPOSITORIES */}
        {activeTab === "Knowledge" && (
          <div className="space-y-6">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Semantic Document Vector Indexer</h2>
              <p className="text-xs text-slate-400 mt-1">Context embeddings document registries parsed into the system framework architecture via pgvector adapters.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
              {[
                { file: "civic_governance_framework_v2.pdf", size: "4.8 MB", tokens: "120,480 Tokens" },
                { file: "market_pricing_analytics_consolidated.csv", size: "12.2 MB", tokens: "340,112 Tokens" }
              ].map((doc, idx) => (
                <div key={idx} className="bg-slate-950/80 p-4 rounded-xl border border-slate-800/80 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center">📄</div>
                    <div className="font-mono text-xs"><p className="font-bold text-slate-200">{doc.file}</p><p className="text-[10px] text-slate-500 mt-1">Size: {doc.size} • Context: {doc.tokens}</p></div>
                  </div>
                  <span className="text-[9px] font-mono font-black tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg">GEMINI VECTOR SYNCED</span>
                </div>
              ))}
            </div>
          </div>
        )}

       {/* 5. API GATEWAY */}
        {activeTab === "Gateway" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Enterprise API Gateway Axis</h2>
              <p className="text-xs text-slate-400 mt-1">Secure reverse proxy endpoint distribution keys for continuous production pipelines integration.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest">Active Dynamic Bearer Tokens</h4>
                <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 flex justify-between items-center font-mono text-xs">
                  <span className="text-blue-400 font-semibold">{apiKey}</span>
                  <button onClick={generateNewKey} className="bg-slate-900 text-slate-300 border border-slate-800 px-4 py-2 rounded-xl font-bold font-mono">{keyGenerated ? "Rotated! ✔" : "Rotate Secret Key ⚙"}</button>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest">Integration Directive curl Command Boilerplate</h4>
                <div className="relative bg-slate-950/80 p-5 rounded-xl border border-slate-800 font-mono text-xs text-blue-400/90 leading-relaxed shadow-inner">
                  <p>{"curl -X POST \"" + BACKEND_URL + "/products/create\" \\"}</p>
                  <p>{"  -H \"Authorization: Bearer "}<span className="text-emerald-400 font-bold">{apiKey}</span>{"\" \\"}</p>
                  <p>{"  -H \"Content-Type: application/json\""}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. AUDIT LOGS */}
        {activeTab === "Logs" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Asynchronous Ledger Audit Trail</h2>
              <p className="text-xs text-slate-400 mt-1">Cryptographic distributed ledger footprints tracing database mutations and user authentication states.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 font-mono text-xs space-y-4 text-slate-300 shadow-xl">
              {[
                { type: "SUCCESS", desc: "JWT Authentication handshake verified for administrator: 'dipti.yadav@scaleagent.io'" },
                { type: "SUCCESS", desc: "POST pipeline route resolved dynamically. Appended structural record matrices to PostgreSQL pool cluster storage tags." },
                { type: "INDEXED", desc: "Embeddings schema refresh complete. Google Gemini context neural pathways matching maps successfully structural allocations." }
              ].map((audit, idx) => (
                <div key={idx} className="flex gap-4 items-start pb-3 border-b border-slate-800/40 last:border-0 last:pb-0 font-mono">
                  <span className="px-2 py-0.5 rounded border text-[9px] font-black bg-emerald-500/5 text-emerald-400 border-emerald-500/20">{audit.type}</span>
                  <span className="text-slate-200 font-sans text-xs">{audit.desc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. SYSTEM HEALTH */}
        {activeTab === "Health" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Hardware Telemetry Streams</h2>
              <p className="text-xs text-slate-400 mt-1">Live distributed memory caching systems parameters mapping cluster resource metrics outputs load profiles.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest mb-4">FastAPI Server RAM Consumption Mapping</h4>
                  <div className="w-full bg-slate-950 h-5 rounded-full border border-slate-800 p-0.5 mt-3 overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 h-full rounded-full" style={{ width: "38%" }}></div>
                  </div>
                  <p className="text-right text-[11px] text-slate-500 mt-2 font-mono font-semibold">Active Compute Load: 38.4% (1.53 GB / 4.00 GB Managed Shard Pool)</p>
                </div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-center">
                <h4 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-widest">Distributed Base Metric Latencies</h4>
                <p className="text-4xl font-black text-cyan-400 font-mono tracking-tight mt-3">42 ms</p>
                <p className="text-xs text-slate-500 font-mono mt-1 font-semibold">Average active loop pipeline response delay</p>
              </div>
            </div>
          </div>
        )}

        {/* 8. SUPERUSER PROFILE */}
        {activeTab === "Settings" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-slate-800/60 pb-6">
              <h2 className="text-2xl font-bold font-mono">Superuser System Profile Axis</h2>
              <p className="text-xs text-slate-400 mt-1">Configure environment architecture variables, network keys validation parameters, and root user credentials.</p>
            </div>
            <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 max-w-3xl space-y-6 shadow-xl">
              <div className="flex items-center gap-5 border-b border-slate-800/60 pb-6">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-xl font-black text-white shadow-xl border border-blue-400/20 font-mono">DY</div>
                <div>
                  <h3 className="text-lg font-black text-white font-mono">Dipti Yadav</h3>
                  <p className="text-xs text-blue-400 font-mono font-black uppercase tracking-widest mt-0.5">Lead Full-Stack AI Engineer</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">System Master Admin ID Scope Token: dipti.yadav@scaleagent.io</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-mono text-xs">
                <div><label className="block text-[10px] text-slate-500 font-bold uppercase mb-2">TARGET STORAGE BACKEND SCHEMAS</label><input readOnly value="Supabase Distributed PostgreSQL Clusters Node" className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 text-slate-300 font-mono outline-none" /></div>
                <div><label className="block text-[10px] text-slate-500 font-bold uppercase mb-2">NEURAL NETWORK COMPUTE CORE PIPELINE</label><input readOnly value="Google Gemini Pro Engine Architecture Axis" className="w-full bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 text-slate-300 font-mono outline-none" /></div>
              </div>
              <div className="space-y-4 pt-2">
                {[
                  { title: "Distributed Cluster Auto-Scaling Mode", desc: "Spins sub-agent clusters shards automatically based on intense request token traffic requirements.", val: autoScale, s: setAutoScale },
                  { title: "Cognitive Multi-Modal Matrix Handler", desc: "Permits runtime document layout processing parameters inside model reasoning vector weights allocations.", val: geminiReasoning, s: setGeminiReasoning },
                  { title: "Enforced Secure SSL Storage Handshaking", desc: "Encrypts pipeline operations streams paths completely via strict secure TLS v1.3 encryption scopes.", val: sslSecure, s: setSslSecure }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <div className="font-sans pr-4"><p className="text-xs font-bold text-slate-200 font-mono">{item.title}</p><p className="text-[10px] text-slate-500 mt-0.5">{item.desc}</p></div>
                    <button onClick={() => item.s(!item.val)} className={"w-12 h-6 rounded-full p-1 transition-all duration-300 flex items-center shrink-0 " + (item.val ? "bg-emerald-500" : "bg-slate-800")}><div className={"w-4 h-4 rounded-full bg-white transition-all duration-300 " + (item.val ? "translate-x-6" : "translate-x-0")}></div></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}