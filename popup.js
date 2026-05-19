const storageKey = "searchSites"

const defaults = [
	{
		id: 'scholar',
		name: 'Google Scholar',
		url: 'https://scholar.google.com/scholar?q=%s',
		enabled: true
	},
	{
		id: 'scihub',
		name: 'Sci-Hub',
		url: 'https://sci-hub.st/%s',
		enabled: true
	},
]

async function loadSites() {
	const { [storageKey]: sites } = await chrome.storage.sync.get(storageKey)
	return sites || defaults
}

async function saveSites(sites) {
	await chrome.storage.sync.set({ [storageKey]: sites })
}

function render(sites) {
	const list = document.getElementById('list')
	list.innerHTML = sites.map((s,i) => `
	<div style="margin:4px 0;padding:4px;border:1px solid #ccc;">
		<strong>${s.name}</strong>
		<small>${s.url}</small>
		<label>Enabled <input type="checkbox" ${s.enabled ? "checked" : ""} onchange="toggle(${i})" /></label>
		<button onclick="remove(${i})">X</button>
	</div>
	`).join("")
	window._sites = sites
}

window.toggle = function(i) {
	const sites = window._sites
	sites[i].enabled = !sites[i].enabled
	saveSites(sites)
}

window.remove = function(i) {
	const sites = window._sites
	sites.splice(i, 1)
	saveSites(sites)
	render(sites)
}

document.getElementById('add').onclick = async () => {
	const name = document.getElementById('name').value.trim()
	const url = document.getElementById('url').value.trim()
	if (!name || !url) return
	const enabled = document.getElementById('enabled').checked
	const sites = window._sites
	sites.push({id: crypto.randomUUID(), name, url, enabled})
	await saveSites(sites)
	render(sites)
	document.getElementById('name').value = ''
	document.getElementById('url').value = ''
}

loadSites().then(render)