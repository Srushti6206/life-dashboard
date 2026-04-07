import { useState, useEffect, useRef } from "react";

const CATEGORIES = {
  health: {
    label: "Health",
    icon: "⚕",
    color: "#4ade80",
    bg: "rgba(74,222,128,0.08)",
    border: "rgba(74,222,128,0.25)",
    glow: "rgba(74,222,128,0.4)",
  },
  finance: {
    label: "Finance",
    icon: "◈",
    color: "#facc15",
    bg: "rgba(250,204,21,0.08)",
    border: "rgba(250,204,21,0.25)",
    glow: "rgba(250,204,21,0.4)",
  },
  relationships: {
    label: "Relationships",
    icon: "❋",
    color: "#f472b6",
    bg: "rgba(244,114,182,0.08)",
    border: "rgba(244,114,182,0.25)",
    glow: "rgba(244,114,182,0.4)",
  },
  skills: {
    label: "Skills",
    icon: "◬",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.08)",
    border: "rgba(96,165,250,0.25)",
    glow: "rgba(96,165,250,0.4)",
  },
};

const INITIAL_GOALS = {
  health: [
    { id: 1, title: "Run 5km without stopping", progress: 65, target: "5 km", unit: "km" },
    { id: 2, title: "Sleep 8 hours daily", progress: 40, target: "8 hrs", unit: "hrs" },
    { id: 3, title: "Drink 3L water per day", progress: 80, target: "3 L", unit: "L" },
  ],
  finance: [
    { id: 4, title: "Save ₹1,00,000 emergency fund", progress: 55, target: "₹1L", unit: "%" },
    { id: 5, title: "Reduce monthly spending by 20%", progress: 30, target: "20%", unit: "%" },
    { id: 6, title: "Start SIP investment", progress: 100, target: "Done", unit: "%" },
  ],
  relationships: [
    { id: 7, title: "Weekly call with family", progress: 75, target: "Weekly", unit: "%" },
    { id: 8, title: "Make 3 new meaningful friends", progress: 33, target: "3", unit: "%" },
    { id: 9, title: "Plan a trip with close friends", progress: 20, target: "1 trip", unit: "%" },
  ],
  skills: [
    { id: 10, title: "Complete Full Stack course", progress: 70, target: "100%", unit: "%" },
    { id: 11, title: "Learn basic guitar", progress: 45, target: "10 songs", unit: "%" },
    { id: 12, title: "Read 12 books this year", progress: 58, target: "12 books", unit: "%" },
  ],
};

function CircleProgress({ value, color, size = 120, stroke = 8 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(value), 200);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={circ - (circ * animated) / 100}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34,1.56,0.64,1)", filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  );
}

function GoalBar({ progress, color }) {
  const [anim, setAnim] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnim(progress), 300);
    return () => clearTimeout(t);
  }, [progress]);

  return (
    <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 99, height: 6, overflow: "hidden", flex: 1 }}>
      <div style={{
        height: "100%", width: `${anim}%`, borderRadius: 99,
        background: `linear-gradient(90deg, ${color}88, ${color})`,
        boxShadow: `0 0 8px ${color}66`,
        transition: "width 1s cubic-bezier(0.34,1.56,0.64,1)"
      }} />
    </div>
  );
}

function AddGoalModal({ category, onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [progress, setProgress] = useState(0);
  const cat = CATEGORIES[category];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0f1117", border: `1px solid ${cat.border}`,
        borderRadius: 20, padding: 32, width: 400, boxShadow: `0 0 60px ${cat.glow}22`
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
          <span style={{ fontSize: 22 }}>{cat.icon}</span>
          <h3 style={{ color: cat.color, fontFamily: "'Playfair Display', serif", fontSize: 20, margin: 0 }}>
            Add {cat.label} Goal
          </h3>
        </div>
        <input
          placeholder="Goal title..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{
            width: "100%", background: "rgba(255,255,255,0.05)", border: `1px solid ${cat.border}`,
            borderRadius: 10, padding: "12px 14px", color: "#fff", fontSize: 14,
            outline: "none", boxSizing: "border-box", marginBottom: 16, fontFamily: "inherit"
          }}
        />
        <label style={{ color: "#888", fontSize: 12, letterSpacing: 1 }}>INITIAL PROGRESS: {progress}%</label>
        <input
          type="range" min={0} max={100} value={progress}
          onChange={e => setProgress(+e.target.value)}
          style={{ width: "100%", accentColor: cat.color, marginTop: 8, marginBottom: 24 }}
        />
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "12px", background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10,
            color: "#888", cursor: "pointer", fontSize: 14
          }}>Cancel</button>
          <button
            onClick={() => { if (title.trim()) { onAdd(title, progress); onClose(); } }}
            style={{
              flex: 1, padding: "12px", background: cat.color,
              border: "none", borderRadius: 10, color: "#000",
              cursor: "pointer", fontWeight: 700, fontSize: 14
            }}>Add Goal</button>
        </div>
      </div>
    </div>
  );
}

export default function LifeDashboard() {
  const [goals, setGoals] = useState(INITIAL_GOALS);
  const [activeTab, setActiveTab] = useState("overview");
  const [addingTo, setAddingTo] = useState(null);
  const [editingGoal, setEditingGoal] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  const getCatAvg = (cat) => {
    const g = goals[cat];
    return Math.round(g.reduce((s, x) => s + x.progress, 0) / g.length);
  };

  const overallScore = Math.round(
    Object.keys(CATEGORIES).reduce((s, c) => s + getCatAvg(c), 0) / 4
  );

  const addGoal = (category, title, progress) => {
    setGoals(prev => ({
      ...prev,
      [category]: [...prev[category], {
        id: Date.now(), title, progress, target: `${progress}%`, unit: "%"
      }]
    }));
  };

  const updateProgress = (category, id, val) => {
    setGoals(prev => ({
      ...prev,
      [category]: prev[category].map(g => g.id === id ? { ...g, progress: val } : g)
    }));
  };

  const deleteGoal = (category, id) => {
    setGoals(prev => ({
      ...prev,
      [category]: prev[category].filter(g => g.id !== id)
    }));
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Thriving";
    if (score >= 60) return "On Track";
    if (score >= 40) return "Growing";
    return "Starting Up";
  };

  const tabs = ["overview", ...Object.keys(CATEGORIES)];

  return (
    <div style={{
      minHeight: "100vh", background: "#080a0f",
      fontFamily: "'DM Sans', sans-serif", color: "#e8e8e8",
      padding: "0 0 60px 0", overflowX: "hidden"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* Background orbs */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden"
      }}>
        {Object.values(CATEGORIES).map((c, i) => (
          <div key={i} style={{
            position: "absolute",
            width: 400, height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${c.color}08, transparent 70%)`,
            left: `${[10, 70, 20, 75][i]}%`,
            top: `${[10, 15, 60, 65][i]}%`,
            transform: "translate(-50%,-50%)",
            animation: `float${i} ${8 + i * 2}s ease-in-out infinite alternate`
          }} />
        ))}
      </div>

      <style>{`
        @keyframes float0 { from{transform:translate(-50%,-50%) scale(1)} to{transform:translate(-50%,-50%) scale(1.15)} }
        @keyframes float1 { from{transform:translate(-50%,-50%) scale(1.1)} to{transform:translate(-50%,-50%) scale(0.9)} }
        @keyframes float2 { from{transform:translate(-50%,-50%) scale(0.95)} to{transform:translate(-50%,-50%) scale(1.2)} }
        @keyframes float3 { from{transform:translate(-50%,-50%) scale(1.05)} to{transform:translate(-50%,-50%) scale(0.88)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        .goal-card:hover { background: rgba(255,255,255,0.06) !important; }
        .tab-btn:hover { opacity: 1 !important; }
        .action-btn:hover { transform: scale(1.05); }
        input[type=range]::-webkit-slider-thumb { cursor: pointer; }
      `}</style>

      {/* Header */}
      <div style={{
        position: "relative", zIndex: 1,
        padding: "48px 40px 0",
        animation: mounted ? "slideUp 0.6s ease forwards" : "none"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20 }}>
          <div>
            <p style={{ color: "#555", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", margin: "0 0 8px" }}>
              {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
            <h1 style={{
              fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 700, margin: 0, letterSpacing: -1,
              background: "linear-gradient(135deg, #fff 0%, #888 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
            }}>Life Dashboard</h1>
            <p style={{ color: "#555", fontSize: 14, margin: "6px 0 0", fontWeight: 300 }}>Your personal operating system</p>
          </div>

          {/* Overall Score */}
          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 20, padding: "20px 28px", display: "flex", alignItems: "center", gap: 20,
            backdropFilter: "blur(10px)"
          }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CircleProgress value={overallScore} color="#fff" size={80} stroke={5} />
              <div style={{ position: "absolute", textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 600, fontFamily: "'DM Mono'" }}>{overallScore}</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: 2, textTransform: "uppercase" }}>Life Score</div>
              <div style={{ fontSize: 20, fontWeight: 600, fontFamily: "'Playfair Display', serif", color: "#fff" }}>
                {getScoreLabel(overallScore)}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginTop: 40,
          borderBottom: "1px solid rgba(255,255,255,0.07)", paddingBottom: 0
        }}>
          {tabs.map(tab => {
            const cat = CATEGORIES[tab];
            const isActive = activeTab === tab;
            return (
              <button key={tab} className="tab-btn" onClick={() => setActiveTab(tab)} style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "10px 20px", fontSize: 13, fontWeight: 500,
                color: isActive ? (cat?.color || "#fff") : "#444",
                borderBottom: isActive ? `2px solid ${cat?.color || "#fff"}` : "2px solid transparent",
                fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s",
                opacity: isActive ? 1 : 0.7, textTransform: "capitalize",
                letterSpacing: 0.5, marginBottom: -1
              }}>
                {cat ? `${cat.icon} ${cat.label}` : "⊞ Overview"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 1, padding: "32px 40px 0",
        animation: "fadeIn 0.4s ease"
      }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20
            }}>
              {Object.entries(CATEGORIES).map(([key, cat], i) => {
                const avg = getCatAvg(key);
                const catGoals = goals[key];
                const done = catGoals.filter(g => g.progress === 100).length;
                return (
                  <div key={key} onClick={() => setActiveTab(key)} style={{
                    background: cat.bg, border: `1px solid ${cat.border}`,
                    borderRadius: 20, padding: 28, cursor: "pointer",
                    transition: "all 0.3s", backdropFilter: "blur(10px)",
                    animation: `slideUp 0.5s ${i * 0.1}s ease both`
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${cat.glow}22`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                      <div>
                        <div style={{ fontSize: 28, marginBottom: 6 }}>{cat.icon}</div>
                        <div style={{ fontSize: 16, fontWeight: 600, color: cat.color }}>{cat.label}</div>
                        <div style={{ fontSize: 12, color: "#555", marginTop: 2 }}>{done}/{catGoals.length} goals complete</div>
                      </div>
                      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CircleProgress value={avg} color={cat.color} size={72} stroke={6} />
                        <div style={{
                          position: "absolute", fontFamily: "'DM Mono'",
                          fontSize: 15, fontWeight: 500, color: cat.color
                        }}>{avg}%</div>
                      </div>
                    </div>
                    {catGoals.slice(0, 2).map(g => (
                      <div key={g.id} style={{ marginBottom: 10 }}>
                        <div style={{ fontSize: 11, color: "#666", marginBottom: 5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.title}</div>
                        <GoalBar progress={g.progress} color={cat.color} />
                      </div>
                    ))}
                    {catGoals.length > 2 && (
                      <div style={{ fontSize: 11, color: cat.color, marginTop: 8, opacity: 0.7 }}>+{catGoals.length - 2} more goals →</div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Stats row */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 16, marginTop: 24
            }}>
              {[
                { label: "Total Goals", value: Object.values(goals).flat().length, icon: "◈" },
                { label: "Completed", value: Object.values(goals).flat().filter(g => g.progress === 100).length, icon: "✓" },
                { label: "In Progress", value: Object.values(goals).flat().filter(g => g.progress > 0 && g.progress < 100).length, icon: "◑" },
                { label: "Avg Progress", value: `${Math.round(Object.values(goals).flat().reduce((s, g) => s + g.progress, 0) / Object.values(goals).flat().length)}%`, icon: "△" },
              ].map((stat, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14, padding: "18px 22px", display: "flex", alignItems: "center", gap: 14
                }}>
                  <span style={{ fontSize: 18, opacity: 0.4 }}>{stat.icon}</span>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 600, fontFamily: "'DM Mono'" }}>{stat.value}</div>
                    <div style={{ fontSize: 11, color: "#555", letterSpacing: 1 }}>{stat.label.toUpperCase()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CATEGORY TAB */}
        {activeTab !== "overview" && (() => {
          const cat = CATEGORIES[activeTab];
          const catGoals = goals[activeTab];
          const avg = getCatAvg(activeTab);

          return (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, flexWrap: "wrap", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CircleProgress value={avg} color={cat.color} size={90} stroke={7} />
                    <div style={{ position: "absolute", textAlign: "center" }}>
                      <div style={{ fontSize: 18, fontFamily: "'DM Mono'", color: cat.color, fontWeight: 600 }}>{avg}%</div>
                    </div>
                  </div>
                  <div>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, margin: 0, color: cat.color }}>{cat.label}</h2>
                    <p style={{ color: "#555", margin: "4px 0 0", fontSize: 13 }}>{catGoals.length} goals · {catGoals.filter(g => g.progress === 100).length} completed</p>
                  </div>
                </div>
                <button className="action-btn" onClick={() => setAddingTo(activeTab)} style={{
                  background: cat.color, border: "none", borderRadius: 12,
                  padding: "12px 24px", color: "#000", fontWeight: 700,
                  cursor: "pointer", fontSize: 14, fontFamily: "'DM Sans', sans-serif",
                  transition: "transform 0.2s", boxShadow: `0 0 20px ${cat.glow}44`
                }}>+ Add Goal</button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {catGoals.map((goal, i) => (
                  <div key={goal.id} className="goal-card" style={{
                    background: "rgba(255,255,255,0.03)", border: `1px solid rgba(255,255,255,0.07)`,
                    borderRadius: 16, padding: "20px 24px", transition: "background 0.2s",
                    animation: `slideUp 0.4s ${i * 0.08}s ease both`
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          {goal.progress === 100 && <span style={{ color: cat.color, fontSize: 14 }}>✓</span>}
                          <span style={{ fontSize: 15, fontWeight: 500, color: goal.progress === 100 ? cat.color : "#ddd" }}>
                            {goal.title}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{
                          fontFamily: "'DM Mono'", fontSize: 15, fontWeight: 500,
                          color: cat.color, minWidth: 40, textAlign: "right"
                        }}>{goal.progress}%</span>
                        <button onClick={() => deleteGoal(activeTab, goal.id)} style={{
                          background: "none", border: "none", color: "#444", cursor: "pointer",
                          fontSize: 16, padding: "0 4px", transition: "color 0.2s"
                        }}
                          onMouseEnter={e => e.target.style.color = "#ff6b6b"}
                          onMouseLeave={e => e.target.style.color = "#444"}
                        >✕</button>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <GoalBar progress={goal.progress} color={cat.color} />
                    </div>

                    {/* Editable slider */}
                    <div style={{ marginTop: 12 }}>
                      <input
                        type="range" min={0} max={100} value={goal.progress}
                        onChange={e => updateProgress(activeTab, goal.id, +e.target.value)}
                        style={{ width: "100%", accentColor: cat.color, cursor: "pointer" }}
                      />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#444", marginTop: 2 }}>
                        <span>0%</span>
                        <span style={{ color: "#555", fontSize: 11 }}>drag to update progress</span>
                        <span>100%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {catGoals.length === 0 && (
                <div style={{
                  textAlign: "center", padding: "60px 20px",
                  color: "#444", fontSize: 15
                }}>
                  <div style={{ fontSize: 40, marginBottom: 16, opacity: 0.3 }}>{cat.icon}</div>
                  <div>No goals yet.</div>
                  <div style={{ fontSize: 13, marginTop: 6 }}>Add your first {cat.label.toLowerCase()} goal above.</div>
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* Add Goal Modal */}
      {addingTo && (
        <AddGoalModal
          category={addingTo}
          onAdd={(title, progress) => addGoal(addingTo, title, progress)}
          onClose={() => setAddingTo(null)}
        />
      )}
    </div>
  );
}