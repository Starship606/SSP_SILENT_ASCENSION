const navigation = performance.getEntriesByType("navigation")[0];
const url ="https://script.google.com/macros/s/AKfycbxa--_W2CTqZVf3cjaHtHLpkE-EOlxZEnVeI3qUSTO04VVRmcdpoMJHXxnIduwzSkl2Eg/exec";

const params = new URLSearchParams(window.location.search);

function track(source, to) {
    const data = new URLSearchParams({
        source: source,
        to: to,
        date: new Date().toISOString()
    });
    const requestUrl = `${url}?${data}`;
    console.log("url:",requestUrl);

    fetch(requestUrl, {
        mode: "no-cors",
        keepalive: true
    });
}

// Landing Page Visit
if (navigation?.type === "navigate") {
    track(
        params.get("source") || "unknown",
        window.location.href
    );
}

// Join Button Click
document.getElementById("join").addEventListener("click", () => {
    const to = "https://forms.gle/zeDduWWXkEF3cRvHA";

    track(window.location.href, to);

    window.location.href = to;
});