import PluginList from "./components/PluginList";
import PluginInstaller from "./components/PluginInstaller";

export default function PluginStore() {
  return <div className="plugin-store"><div className="plugin-intro"><span className="plugin-symbol">◇</span><div><h2>Extensions de la plateforme</h2><p>Découvrez les modules chargés par le serveur appDesk.</p></div></div><div className="plugin-grid"><PluginList /><PluginInstaller /></div></div>;
}
