import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import PluginStore from "./plugin-store";
import "./styles.css";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  withCredentials: true,
  headers: { Accept: "application/json" },
});

const sections = [
  { id: "overview", label: "Vue d’ensemble", icon: "◫" },
  { id: "tickets", label: "Tickets", icon: "▤" },
  { id: "inventory", label: "Inventaire", icon: "▦" },
  { id: "knowledge", label: "Connaissances", icon: "▧" },
  { id: "plugins", label: "Extensions", icon: "◇" },
];

const resources = {
  tickets: { endpoint: "/tickets/", title: "Tickets", description: "Suivez et gérez les demandes de support.", columns: ["title", "status", "created_at"] },
  inventory: { endpoint: "/inventory/", title: "Inventaire", description: "Retrouvez les équipements enregistrés.", columns: ["name", "serial", "location"] },
  knowledge: { endpoint: "/knowledge/", title: "Base de connaissances", description: "Procédures et articles de référence.", columns: ["title", "updated_at"] },
};

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  if (typeof value === "string" && value.includes("T")) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
  }
  return String(value);
}

function DataPage({ section, refreshKey }) {
  const config = resources[section];
  const [items, setItems] = useState([]);
  const [state, setState] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    api.get(config.endpoint, { signal: controller.signal })
      .then(({ data }) => {
        setItems(Array.isArray(data) ? data : data?.results || []);
        setState("ready");
      })
      .catch((error) => {
        if (error.code === "ERR_CANCELED") return;
        setState(error.response?.status === 401 || error.response?.status === 403 ? "auth" : "error");
      });
    return () => controller.abort();
  }, [config.endpoint, refreshKey]);

  return (
    <section className="content-panel">
      <div className="section-heading"><div><p className="eyebrow">ESPACE DE TRAVAIL</p><h1>{config.title}</h1><p className="muted">{config.description}</p></div></div>
      {state === "loading" && <div className="empty-state"><span className="spinner" />Chargement des données…</div>}
      {state === "auth" && <div className="notice notice-info"><strong>Connexion requise</strong><span>Cette API nécessite une session authentifiée. Connectez-vous à Django Admin ou configurez votre mécanisme d’authentification.</span><a href="/admin/" className="text-link">Ouvrir l’administration →</a></div>}
      {state === "error" && <div className="notice notice-error"><strong>API indisponible</strong><span>Impossible de joindre le serveur. Vérifiez le backend et réessayez.</span></div>}
      {state === "ready" && (items.length ? <div className="table-wrap"><table><thead><tr>{config.columns.map((column) => <th key={column}>{column.replaceAll("_", " ")}</th>)}</tr></thead><tbody>{items.map((item, index) => <tr key={item.id ?? index}>{config.columns.map((column) => <td key={column}>{column === "status" ? <span className={`status status-${String(item[column] || "open").toLowerCase()}`}>{formatValue(item[column])}</span> : formatValue(item[column])}</td>)}</tr>)}</tbody></table></div> : <div className="empty-state"><span className="empty-icon">✳</span><strong>Aucun élément pour le moment</strong><span>Les données apparaîtront ici lorsqu’elles seront disponibles.</span></div>)}
    </section>
  );
}

function Overview({ counts, onNavigate, refreshKey }) {
  return <section className="content-panel">
    <div className="welcome-card"><div><p className="eyebrow eyebrow-light">APPDESK · VERSION 2</p><h1>Bonjour, bienvenue dans votre espace IT.</h1><p>Une vue claire de vos demandes, équipements et ressources.</p></div><div className="welcome-art" aria-hidden="true"><span>✦</span><span>✧</span><span>◈</span></div></div>
    <div className="section-heading overview-heading"><div><p className="eyebrow">VOTRE ACTIVITÉ</p><h2>Vue d’ensemble</h2></div><button className="button button-secondary" onClick={() => window.dispatchEvent(new Event("appdesk-refresh"))}>↻ <span>Actualiser</span></button></div>
    <div className="metric-grid">{[
      ["Tickets", counts.tickets, "Demandes enregistrées", "▤", "metric-blue"],
      ["Équipements", counts.inventory, "Actifs inventoriés", "▦", "metric-violet"],
      ["Articles", counts.knowledge, "Ressources disponibles", "▧", "metric-green"],
    ].map(([label, count, caption, icon, color]) => <button className={`metric-card ${color}`} key={label} onClick={() => onNavigate(label === "Tickets" ? "tickets" : label === "Équipements" ? "inventory" : "knowledge")}><span className="metric-icon">{icon}</span><span className="metric-label">{label}</span><strong>{counts.loading ? "…" : count ?? "—"}</strong><span className="metric-caption">{caption} <span aria-hidden="true">↗</span></span></button>)}</div>
    <div className="quick-card"><div><p className="eyebrow">RACCOURCIS</p><h3>Accès rapide</h3><p className="muted">Accédez directement aux principaux espaces de travail.</p></div><div className="quick-actions"><button onClick={() => onNavigate("tickets")}>Voir les tickets <span>→</span></button><button onClick={() => onNavigate("inventory")}>Parcourir l’inventaire <span>→</span></button><button onClick={() => onNavigate("knowledge")}>Lire la documentation <span>→</span></button></div></div>
    <RecentTickets refreshKey={refreshKey} />
  </section>;
}

function RecentTickets({ refreshKey }) {
  const [tickets, setTickets] = useState([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    api.get("/tickets/", { signal: controller.signal }).then(({ data }) => setTickets((Array.isArray(data) ? data : data?.results || []).slice(0, 5))).catch((error) => { if (error.code !== "ERR_CANCELED") setFailed(true); });
    return () => controller.abort();
  }, [refreshKey]);
  return <div className="recent-card"><div className="card-heading"><div><p className="eyebrow">SUIVI</p><h3>Tickets récents</h3></div><span className="quiet-badge">5 derniers</span></div>{failed ? <p className="muted small">Connectez-vous pour consulter vos tickets.</p> : tickets.length ? <div className="recent-list">{tickets.map((ticket, index) => <div className="recent-row" key={ticket.id ?? index}><span className="ticket-mark">T</span><span className="recent-title">{ticket.title || `Ticket #${ticket.id}`}</span><span className={`status status-${String(ticket.status || "open").toLowerCase()}`}>{ticket.status || "open"}</span><span className="muted small">{formatValue(ticket.created_at)}</span></div>)}</div> : <p className="muted small">Aucun ticket récent à afficher.</p>}</div>;
}

export default function App() {
  const [active, setActive] = useState("overview");
  const [refreshKey, setRefreshKey] = useState(0);
  const [counts, setCounts] = useState({ loading: true, tickets: null, inventory: null, knowledge: null });
  const currentLabel = useMemo(() => sections.find((section) => section.id === active)?.label || "Vue d’ensemble", [active]);

  const refresh = useCallback(() => setRefreshKey((value) => value + 1), []);
  useEffect(() => { window.addEventListener("appdesk-refresh", refresh); return () => window.removeEventListener("appdesk-refresh", refresh); }, [refresh]);
  useEffect(() => {
    let mounted = true;
    Promise.all(Object.entries(resources).map(async ([key, value]) => {
      try { const { data } = await api.get(value.endpoint); return [key, Array.isArray(data) ? data.length : data?.count ?? data?.results?.length ?? 0]; }
      catch { return [key, null]; }
    })).then((entries) => { if (mounted) setCounts({ loading: false, ...Object.fromEntries(entries) }); });
    return () => { mounted = false; };
  }, [refreshKey]);

  return <div className="app-shell">
    <aside className="sidebar"><a className="brand" href="#overview" onClick={(event) => { event.preventDefault(); setActive("overview"); }}><span className="brand-mark">a<span>.</span></span><span className="brand-name">appDesk<small>IT SERVICE DESK</small></span></a><div className="workspace-label">ESPACE DE TRAVAIL</div><nav aria-label="Navigation principale">{sections.map((section) => <button key={section.id} className={`nav-item ${active === section.id ? "active" : ""}`} onClick={() => setActive(section.id)}><span className="nav-icon">{section.icon}</span>{section.label}{section.id === "tickets" && Number.isInteger(counts.tickets) && counts.tickets > 0 && <span className="nav-count">{counts.tickets}</span>}</button>)}</nav><div className="sidebar-footer"><div className="help-card"><span className="help-icon">?</span><strong>Besoin d’aide ?</strong><p>Consultez les guides et procédures de votre équipe.</p><button onClick={() => setActive("knowledge")}>Centre d’aide <span>→</span></button></div><div className="profile"><div className="avatar">IT</div><div><strong>Équipe IT</strong><span>Portail de support</span></div><span className="profile-menu">···</span></div></div></aside>
    <main className="main-area"><header className="topbar"><div className="breadcrumbs"><span>appDesk</span><span className="crumb-separator">/</span><strong>{currentLabel}</strong></div><div className="topbar-actions"><span className="version-pill"><i /> Version 2.0</span><a className="admin-link" href="/admin/" title="Administration Django">Administration <span>↗</span></a></div></header><div className="page-content">{active === "overview" ? <Overview counts={counts} onNavigate={setActive} refreshKey={refreshKey} /> : active === "plugins" ? <div className="content-panel"><div className="section-heading"><div><p className="eyebrow">ÉCOSYSTÈME</p><h1>Extensions</h1><p className="muted">Gérez les modules disponibles pour votre instance.</p></div></div><PluginStore /></div> : <DataPage section={active} refreshKey={refreshKey} />}</div><footer className="app-footer"><span>appDesk <strong>2.0.0</strong></span><span>La gestion du support, simplement.</span></footer></main>
  </div>;
}
