// BlinknPay shared navigation (Mobile Drawer + Desktop Sidebar)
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

    function initNavigation() {
        let current = window.location.pathname.split("/").pop() || "index.html";
        if (!current.includes(".")) current += ".html";

        // Remove any previously injected mobile header or overlay to avoid duplicates
        document.getElementById("bp-mobile-header")?.remove();
        document.getElementById("bp-sidebar-overlay")?.remove();

        const navLinksHTML = pages.map(([href, icon, label]) => {
            const isActive = href === current;
            const activeClass = isActive
                ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/20"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200";
            return `
                <a href="${href}" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${activeClass}">
                    <i data-lucide="${icon}" class="w-5 h-5 shrink-0"></i>
                    <span>${label}</span>
                </a>
            `;
        }).join("");

        // Mobile Header
        const mobileHeader = document.createElement("div");
        mobileHeader.id = "bp-mobile-header";
        mobileHeader.className = "md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between sticky top-0 z-40 w-full";
        mobileHeader.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white text-sm">BP</div>
                <span class="text-lg font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">BlinknPay</span>
            </div>
            <button id="bp-mobile-menu-btn" type="button" aria-label="Open menu" class="p-2 text-slate-300 hover:text-white bg-slate-800/70 rounded-xl border border-slate-700/60">
                <i data-lucide="menu" class="w-5 h-5"></i>
            </button>
        `;

        // Sidebar (<aside>)
        let aside = document.querySelector("aside");
        if (!aside) {
            aside = document.createElement("aside");
            document.body.prepend(aside);
        }

        aside.id = "bp-sidebar";
        aside.className = "w-64 shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col justify-between fixed inset-y-0 left-0 z-50 transform -translate-x-full md:translate-x-0 md:sticky md:top-0 md:h-screen transition-transform duration-200 ease-in-out overflow-y-auto";
        aside.innerHTML = `
            <div class="p-6">
                <div class="flex items-center justify-between mb-8">
                    <div class="flex items-center gap-3">
                        <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg text-white">BP</div>
                        <span class="text-xl font-bold tracking-wide bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">BlinknPay</span>
                    </div>
                    <button id="bp-sidebar-close-btn" type="button" aria-label="Close menu" class="md:hidden text-slate-400 hover:text-white p-1">
                        <i data-lucide="x" class="w-5 h-5"></i>
                    </button>
                </div>
                <nav class="space-y-1">
                    ${navLinksHTML}
                </nav>
            </div>
            <div class="p-6 border-t border-slate-800">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-sm font-semibold text-indigo-300">BP</div>
                    <div>
                        <p class="text-sm font-medium text-slate-200">Admin Portal</p>
                        <p class="text-xs text-slate-500">Node Cluster Active</p>
                    </div>
                </div>
            </div>
        `;

        // Mobile Backdrop Overlay
        const overlay = document.createElement("div");
        overlay.id = "bp-sidebar-overlay";
        overlay.className = "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 hidden md:hidden";

        document.body.prepend(overlay);
        document.body.prepend(mobileHeader);

        const menuBtn = document.getElementById("bp-mobile-menu-btn");
        const closeBtn = document.getElementById("bp-sidebar-close-btn");

        function toggleDrawer() {
            aside.classList.toggle("-translate-x-full");
            overlay.classList.toggle("hidden");
        }

        menuBtn?.addEventListener("click", toggleDrawer);
        closeBtn?.addEventListener("click", toggleDrawer);
        overlay?.addEventListener("click", toggleDrawer);

        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initNavigation);
    } else {
        initNavigation();
    }
})();
