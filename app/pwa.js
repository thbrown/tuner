// Offline support
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(console.error);
}

// Keep the screen awake from the first interaction onwards. The browser drops
// the lock whenever the app is hidden, so take it again on return.
(function () {
  if (!("wakeLock" in navigator)) {
    return;
  }

  let interacted = false;
  let pending = false;
  let lock = null;

  const keepAwake = async function () {
    if (pending || (lock && !lock.released) || document.hidden) {
      return;
    }
    pending = true;
    try {
      lock = await navigator.wakeLock.request("screen");
    } catch (error) {
      // Refused, e.g. in battery saver. The next interaction tries again.
      console.warn("Wake lock:", error.message);
    }
    pending = false;
  };

  ["pointerup", "keydown"].forEach(function (type) {
    document.addEventListener(
      type,
      function () {
        interacted = true;
        keepAwake();
      },
      true
    );
  });

  document.addEventListener("visibilitychange", function () {
    if (interacted) {
      keepAwake();
    }
  });
})();
