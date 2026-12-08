// BlinknPay shared sidebar. Edit this list and every page updates.
(() => {
    const pages = [
        ["index.html", "layout-dashboard", "Overview"],
        ["merchant.html", "store", "Merchants"],
        ["user.html", "user-check", "Registered Users"],
        ["customer.html", "users", "Users Sessions"],
        ["rpids.html", "radio", "Quad-Channel RPIDs"],
        ["wallets.html", "wallet", "Wallet Ledgers"],
        ["revenue.html", "banknote", "Revenue"],
        ["ledger.html", "book-open", "Ledger Entries"],
        ["analytics.html", "bar-chart-3", "Analytics"],
        ["node.html", "cpu", "Hardware Nodes"],
        ["disputes.html", "alert-triangle", "Disputes"],
        ["settings.html", "settings", "Settings"]
    ];

    // GitHub Pages can serve "revenue.html" as "revenue" too
    let current = location.pathname.split("/").pop() || "index.html";
    if (!current.includes(".")) current += ".html";

    let aside = document.querySelector("aside");
    if (!aside) {
        aside = document.createElement("aside");
        document.body.prepend(aside);
    }

    aside.className = "w-64 shrink-0 bg-slate-900 border-r border-slate-800 p-6 hidden md:block sticky top-0 h-screen overflow-y-auto";
    aside.innerHTML = `
        <div class="flex items-center gap-3 mb-8">
            <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white">BP</div>
            <span class="text-xl font-bold text-indigo-400">BlinknPay</span>
        </div>
        <nav class="space-y-1">
            ${pages.map(([href, icon, label]) => `
                <a href="${href}" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${href === current ? "bg-indigo-600/20 text-indigo-400" : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"}">
                    <i data-lucide="${icon}" class="w-5 h-5"></i><span>${label}</span>
                </a>`).join("")}
        </nav>`;

    if (window.lucide) lucide.createIcons();
})();
