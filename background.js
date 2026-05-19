chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'scholarSearch',
        title: 'Search Google Scholar',
        contexts: ["selection"]
    })
})

chrome.contextMenus.onClicked.addListener((info) => {
	if (info.menuItemId === "scholarSearch") {
		const query = encodeURIComponent(info.selectionText)
		chrome.tabs.create({url: `https://scholar.google.com/scholar?q=${query}`})
	}
})