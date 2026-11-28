import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { registerSW } from "virtual:pwa-register";
import { requestPersistentStorage } from "./lib/persistentStorage";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { registerGoatCounter } from "@/lib/analytics";

import { startSynchronization } from "./lib/synchronization";
import { sizeInstalledWindowsAppOnFirstLaunch } from "./lib/installedWindow";

async function start() {
  sizeInstalledWindowsAppOnFirstLaunch();
  const synchronization = startSynchronization().catch(() => {});
  if (location.search || location.hash.includes("=")) await synchronization;
  registerGoatCounter();
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </StrictMode>
  );
}

void start();

// Will add a persistent storage request to the browser
void requestPersistentStorage();

const updateSW = registerSW({
  onNeedRefresh() {
    if (confirm("A new version is available. Reload now?")) {
      void updateSW(true);
    }
  },
  onOfflineReady() {
    console.log("App is ready to work offline");
  },
});
