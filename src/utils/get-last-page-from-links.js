export const getLastPageFromLinks = (links) => {
	if (!links) return 1;
	const lastLinkMatch = links.match(/<([^>]+)>; rel="last"/);
	if (!lastLinkMatch) return 1;
	const lastUrl = lastLinkMatch[1];
	const pageMatch = lastUrl.match(/_page=(\d+)/);
	return pageMatch ? Number(pageMatch[1]) : 1;
};
