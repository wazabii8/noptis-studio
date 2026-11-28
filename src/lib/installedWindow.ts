const firstLaunchKey = "noptis-studio:initial-window-sizing-checked";

export function sizeInstalledWindowsAppOnFirstLaunch() {
  if (!navigator.userAgent.includes("Windows NT") || !window.matchMedia("(display-mode: standalone)").matches) {
    return;
  }

  try {
    // Let Edge restore the user's window size and position on later launches.
    if (localStorage.getItem(firstLaunchKey) !== null) return;
    localStorage.setItem(firstLaunchKey, "true");
  } catch {
    // Without a saved flag, sizing could override the user's choice on every launch.
    return;
  }

  const width = Math.min(window.outerWidth, 960, Math.floor(window.screen.availWidth * 0.9));
  const height = Math.min(window.outerHeight, 680, Math.floor(window.screen.availHeight * 0.9));

  if (width > 0 && height > 0 && (width < window.outerWidth || height < window.outerHeight)) {
    window.resizeTo(width, height);
  }
}
