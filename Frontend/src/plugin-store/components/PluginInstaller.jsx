import axios from "axios";
import { useState } from "react";

export default function PluginInstaller() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState("idle");
  const [message, setMessage] = useState("");

  async function installPlugin(event) {
    event.preventDefault();
    if (!url.trim()) return;
    setState("loading");
    setMessage("");
    try {
      const { data } = await axios.post("/api/plugins/install/", { url: url.trim() }, { withCredentials: true });
      setState("success");
      setMessage(`${data.installed || "Module"} a été installé. Actualisez le serveur pour le charger.`);
      setUrl("");
    } catch (error) {
      setState("error");
      setMessage(error.response?.data?.detail || "Installation indisponible. Vérifiez les droits administrateur et la configuration serveur.");
    }
  }

  return <section className="plugin-card installer-card"><div className="plugin-card-heading"><span className="plugin-card-icon install-icon">＋</span><div><h3>Installer un module</h3><p>Ajoutez une archive ZIP depuis une source de confiance.</p></div></div><form onSubmit={installPlugin} className="installer-form"><label htmlFor="plugin-url">URL de l’archive</label><input id="plugin-url" type="url" inputMode="url" placeholder="https://exemple.org/module.zip" value={url} onChange={(event) => setUrl(event.target.value)} required /><p className="field-hint">L’installation distante doit être activée par l’administrateur du serveur.</p><button className="button button-primary" type="submit" disabled={state === "loading"}>{state === "loading" ? "Installation…" : "Installer le module"}</button>{message && <p className={`form-message ${state}`} role="status">{message}</p>}</form></section>;
}
