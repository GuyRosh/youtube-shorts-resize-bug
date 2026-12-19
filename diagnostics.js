// Run in the DevTools console on YouTube Shorts, then reproduce the resize.
// Logs local browser events only. Refresh the page to remove listeners.
(() => {
    let lastURL = location.href;
    function log(event, data = {}) {
        console.log(event, {
            time: performance.now().toFixed(2),
            url: location.href,
            width: innerWidth,
            height: innerHeight,
            visibility: document.visibilityState,
            ...data
        });
    }
    window.addEventListener("resize", () => log("RESIZE"));
    document.addEventListener("scroll", e => {
        log("SCROLL", {
            element: e.target.nodeName,
            scrollTop: e.target.scrollTop
        });
    }, true);
    if (window.navigation) {
        navigation.addEventListener("navigate", e => {
            log("NAVIGATION", {
                destination: e.destination.url,
                type: e.navigationType,
                userInitiated: e.userInitiated
            });
            console.trace("Navigation stack");
        });
    }
    setInterval(() => {
        if (location.href !== lastURL) {
            log("URL CHANGED", {from: lastURL, to: location.href});
            lastURL = location.href;
        }
    }, 50);
    console.log("Diagnostic monitor ready");
})();
