
import React, { useEffect, useState } from "react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";

function uptime(seconds = 0) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `${d}d ${h}h ${m}m`;
}

function Metric({ title, value, detail, icon, color }) {
  const percentage = Math.min(100, Math.max(0, Number(value) || 0));

  return (
    <div className={`metric-card ${color}`}>
      <div className="metric-top">
        <div className="metric-icon">{icon}</div>
        <span className="live-tag">● LIVE</span>
      </div>
      <p>{title}</p>
      <h2>{percentage.toFixed(1)}<small>%</small></h2>
      <div className="progress">
        <div style={{ width: `${percentage}%` }} />
      </div>
      <span className="metric-detail">{detail}</span>
    </div>
  );
}

export default function App() {
  const [metrics, setMetrics] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [updated, setUpdated] = useState("");

  async function fetchMetrics() {
    try {
      const response = await fetch("/api/metrics");
      if (!response.ok) throw new Error("API connection failed");

      const data = await response.json();

      setMetrics(data);
      setError("");
      setUpdated(new Date().toLocaleTimeString());

      setHistory(old => [
        ...old,
        {
          time: new Date().toLocaleTimeString(),
          cpu: data.cpu_percent,
          memory: data.memory.percent
        }
      ].slice(-20));

    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    fetchMetrics();
    const timer = setInterval(fetchMetrics, 5000);
    return () => clearInterval(timer);
  }, []);

  const cpu = metrics?.cpu_percent ?? 0;
  const ram = metrics?.memory?.percent ?? 0;
  const disk = metrics?.disk?.percent ?? 0;

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">ϟ</span>
          <div>
            <h2>Pulse<span>Ops</span></h2>
            <small>INFRASTRUCTURE</small>
          </div>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <div className="nav-item active">▦ &nbsp; Overview</div>
        <div className="nav-item">▣ &nbsp; Servers</div>
        <div className="nav-item">⌁ &nbsp; Performance</div>
        <div className="nav-item">◈ &nbsp; Monitoring</div>

        <div className="sidebar-bottom">
          <div className="sidebar-card">
            <span>✦</span>
            <h4>Infrastructure Health</h4>
            <p>Your Linux server is being monitored in real time.</p>
          </div>
          <div className="user-profile">
            <div className="avatar">LE</div>
            <div>
              <strong>Linux Engineer</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">

        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> Overview
          </div>

          <div className="top-actions">
            <span className={`system-status ${error ? "offline" : ""}`}>
              ● {error ? "Connection Issue" : "All Systems Operational"}
            </span>

            <button onClick={fetchMetrics} className="refresh-btn">
              ↻ Refresh
            </button>

            <div className="avatar">LE</div>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <span className="eyebrow">INFRASTRUCTURE MONITORING</span>
            <h1>System Overview</h1>
            <p>Monitor your Linux server performance and system health.</p>
          </div>

          <div className="updated">
            <small>LAST UPDATED</small>
            <strong>{updated || "Connecting..."}</strong>
            <span>Auto refresh: 5 seconds</span>
          </div>
        </section>

        {error && (
          <div className="error-banner">
            ⚠ {error}. Check your backend container.
          </div>
        )}

        {/* SERVER INFORMATION */}
        <section className="server-banner">
          <div className="server-icon">▣</div>
          <div>
            <small>MONITORED SERVER</small>
            <h3>{metrics?.hostname || "Loading server..."}</h3>
            <span className="online">● Linux server online</span>
          </div>

          <div className="uptime">
            <small>SYSTEM UPTIME</small>
            <h3>{uptime(metrics?.uptime_seconds)}</h3>
          </div>

          <div className="server-status">
            <span>●</span> {error ? "Check connection" : "Healthy"}
          </div>
        </section>

        {/* METRIC CARDS */}
        <div className="section-title">
          <div>
            <h2>Resource Utilization</h2>
            <p>Live server resource consumption</p>
          </div>
          <span className="live-indicator">● LIVE METRICS</span>
        </div>

        <section className="metrics-grid">

          <Metric
            title="CPU Usage"
            value={cpu}
            detail="Processor utilization"
            icon="◈"
            color="blue"
          />

          <Metric
            title="Memory Usage"
            value={ram}
            detail={`${metrics?.memory?.used_gb ?? 0} GB / ${metrics?.memory?.total_gb ?? 0} GB`}
            icon="▤"
            color="purple"
          />

          <Metric
            title="Disk Usage"
            value={disk}
            detail={`${metrics?.disk?.used_gb ?? 0} GB / ${metrics?.disk?.total_gb ?? 0} GB`}
            icon="▥"
            color="green"
          />

        </section>

        {/* PERFORMANCE CHART */}
        <section className="bottom-grid">

          <div className="panel chart-panel">
            <div className="panel-header">
              <div>
                <h2>Performance Analytics</h2>
                <p>CPU and memory utilization history</p>
              </div>

              <div className="legend">
                <span className="cpu-dot" /> CPU
                <span className="ram-dot" /> Memory
              </div>
            </div>

            <div className="chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#48a5ff" stopOpacity={0.35}/>
                      <stop offset="100%" stopColor="#48a5ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="ramGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.3}/>
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke="#26364d" strokeDasharray="4 4" vertical={false}/>

                  <XAxis dataKey="time" tick={{fill:"#899bb3",fontSize:10}}/>
                  <YAxis domain={[0,100]} tick={{fill:"#899bb3",fontSize:10}}/>

                  <Tooltip contentStyle={{
                    background:"#142238",
                    border:"1px solid #344760",
                    borderRadius:10,
                    color:"#fff"
                  }}/>

                  <Area
                    type="monotone"
                    dataKey="cpu"
                    name="CPU %"
                    stroke="#48a5ff"
                    fill="url(#cpuGradient)"
                    strokeWidth={2}
                  />

                  <Area
                    type="monotone"
                    dataKey="memory"
                    name="Memory %"
                    stroke="#a78bfa"
                    fill="url(#ramGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* HEALTH PANEL */}
          <div className="panel health-panel">
            <div className="panel-header">
              <div>
                <h2>Server Health</h2>
                <p>Resource status overview</p>
              </div>
              <span className="health-icon">✓</span>
            </div>

            {[
              ["CPU", cpu],
              ["Memory", ram],
              ["Disk", disk]
            ].map(([name, value]) => (
              <div className="health-row" key={name}>
                <div>
                  <span>{name}</span>
                  <strong>{Number(value).toFixed(1)}%</strong>
                </div>
                <div className="health-track">
                  <div
                    style={{width:`${Math.min(100,Number(value))}%`}}
                    className={Number(value) >= 85 ? "warning-fill" : ""}
                  />
                </div>
                <small>
                  {Number(value) >= 85
                    ? "High utilization"
                    : "Within normal range"}
                </small>
              </div>
            ))}

            <div className="health-footer">
              ● {error ? "Monitoring needs attention" : "Monitoring service running"}
            </div>
          </div>

        </section>

        <footer className="footer">
          <span>PulseOps · Docker Linux Monitoring</span>
          <span>Powered by React · Flask · Nginx · Docker</span>
        </footer>

      </main>
    </div>
  );
}
