chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: 'scholarSearch',
        title: 'Search Google Scholar',
        contexts: ["selection"]
    })
    chrome.contextMenus.create({
        id: 'scihubSearch',
        title: 'Search Sci-Hub',
        contexts: ["selection"]
    })
})

chrome.contextMenus.onClicked.addListener((info) => {
    const query = encodeURIComponent(info.selectionText)
	if (info.menuItemId === "scholarSearch") {
		chrome.tabs.create({url: `https://scholar.google.com/scholar?q=${query}`})
	} else if (info.menuItemId === "scihubSearch") {
        chrome.tabs.create({url: `https://sci-hub.st/${query}`})
    }
})