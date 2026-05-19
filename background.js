const storageKey = "searchSites";

const defaults = [
  {
    id: "scholar",
    name: "Google Scholar",
    url: "https://scholar.google.com/scholar?q=%s",
    enabled: true,
  },
  {
    id: "scihub",
    name: "Sci-Hub",
    url: "https://sci-hub.st/%s",
    enabled: true,
  },
];

async function ensureDefaults() {
  const { [storageKey]: sites } = await chrome.storage.sync.get(storageKey);
  if (!sites) {
    await chrome.storage.sync.set({ [storageKey]: defaults });
  }
}

async function buildMenus() {
  await chrome.contextMenus.removeAll();
  const { [storageKey]: sites } = await chrome.storage.sync.get(storageKey);
  for (const site of sites || defaults) {
    if (!site.enabled) continue;
    chrome.contextMenus.create({
      id: site.id,
      title: `Search ${site.name}`,
      contexts: ["selection"],
    });
  }
}

chrome.runtime.onInstalled.addListener(async () => {
	await ensureDefaults()
	await buildMenus()
});

chrome.storage.onChanged.addListener(async (changes) => {
	if (changes[storageKey]) await buildMenus()
})

chrome.contextMenus.onClicked.addListener((info) => {
  const query = encodeURIComponent(info.selectionText);
  chrome.storage.sync.get(storageKey, (result) => {
		const sites = result[storageKey] || defaults
		const site = sites.find(s => s.id === info.menuItemId)
		if (site) {
			chrome.tabs.create({url: site.url.replace('%s', query)})
		}
	})
});
