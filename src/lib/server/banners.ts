// Array order is the extension's rotation order. Donations and stars are mandatory.
// Additional entries require a unique id, title, text, cta, and HTTPS url.
// Set enabled: false on an additional entry to hide it.
export const bannerConfig = {
	banners: [
		{ id: 'donations' },
		{
			id: 'capyfind',
			title: 'Meet Capyfind',
			iconUrl: 'https://www.capyfind.com/logo.svg',
			text: 'Circle-to-search for your desktop. Join the waitlist to hear when it launches.',
			cta: 'Join waitlist',
			url: 'https://capyfind.com',
			enabled: true
		},
		{
			id: 'survey',
			title: 'Help shape Monochromate',
			iconUrl: 'https://api.iconify.design/iconoven:survey.svg ',
			text: 'Tell me what features you want next and what new things we should build.',
			cta: 'Take survey',
			url: 'https://app.antforms.com/forms/monochromate-mwclowlq',
			enabled: true
		},
		{ id: 'stars' }
	]
};
