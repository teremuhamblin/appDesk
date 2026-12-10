import axios from "axios";
import { useEffect, useState } from "react";

export default function PluginList() {
  const [plugins, setPlugins] = useState([]);
  const [state, setState] = useState("loading");
  useEffect(() => {
    const controller = new AbortController();
    axios.get("/api/plugins/list/", { signal: controller.signal })
      .then(({ data }) => { setPlugins(Array.isArray(data) ? data : []); setState("ready"); })
      .catch((error) => { if (error.code !== "ERR_CANCELED") setState("error"); });
    return () => controller.abort();
  }, []);
  return <section className="plugin-card"><div className="plugin-card-heading"><span className="plugin-card-icon">▧</span><div><h3>Modules installés</h3><p>Extensions actives sur cette instance.</p></div></div>{state === "loading" ? <p className="muted small">Chargement…</p> : state === "error" ? <p className="muted small">Impossible de charger la liste des modules.</p> : plugins.length ? <ul className="plugin-list">{plugins.map((plugin) => <li key={plugin.name}><span className="plugin-status-dot" /><span className="plugin-name">{plugin.name}<small>{plugin.description || "Module appDesk"}</small></span><span className="plugin-version">v{plugin.version}</span></li>)}</ul> : <div className="plugin-empty">Aucun module additionnel n’est chargé.</div>}</section>;
}
