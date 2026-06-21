// ╔╗ ╔═╗╔╗╔╔╦╗╔═╗
// ╠╩╗║╣ ║║║ ║ ║ ║
// ╚═╝╚═╝╝╚╝ ╩ ╚═╝
// ┌─┐┌─┐┌┐┌┌─┐┬┌─┐┬ ┬┬─┐┌─┐┌┬┐┬┌─┐┌┐┌
// │  │ ││││├┤ ││ ┬│ │├┬┘├─┤ │ ││ ││││
// └─┘└─┘┘└┘└  ┴└─┘└─┘┴└─┴ ┴ ┴ ┴└─┘┘└┘

const CONFIG = {
	// ┌┐ ┌─┐┌─┐┬┌─┐┌─┐
	// ├┴┐├─┤└─┐││  └─┐
	// └─┘┴ ┴└─┘┴└─┘└─┘

	// General
	name: 'Hollow',
	imageBackground: false,
	openInNewTab: true,
	twelveHourFormat: false,

	// Greetings
	greetingMorning: 'Доброе утро!',
	greetingAfternoon: 'Добрый день,',
	greetingEvening: 'Добрый вечер,',
	greetingNight: 'Ложись спать!',

	// Layout
	bentoLayout: 'lists', // 'bento', 'lists', 'buttons'

	// Weather
	weatherKey: 'fb25340248448d0ff543153c5516faaa', // Сюда можно вставить свой API-ключ от OpenWeatherMap
	weatherIcons: 'OneDark', // 'Onedark', 'Nord', 'Dark', 'White'
	weatherUnit: 'C', // 'F', 'C'
	language: 'ru', // Язык погоды изменен на русский

	trackLocation: false, // Выключаем автотрекинг, так как жестко задали координаты Любани ниже
	defaultLatitude: '51.120',
	defaultLongitude: '15.288',

	// Autochange
	autoChangeTheme: true,

	// Autochange by OS
	changeThemeByOS: true,

	// Autochange by hour options (24hrs format, string must be in: hh:mm)
	changeThemeByHour: false,
	hourDarkThemeActive: '18:30',
	hourDarkThemeInactive: '07:00',

	// ┌┐ ┬ ┬┌┬┐┌┬┐┌─┐┌┐┌┌─┐
	// ├┴┐│ │ │  │ │ ││││└─┐
	// └─┘└─┘ ┴  ┴ └─┘┘└┘└─┘

	firstButtonsContainer: [
		{
			id: '1',
			name: 'Github',
			icon: 'github',
			link: 'https://github.com/',
		},
		{
			id: '2',
			name: 'Gmail',
			icon: 'mail',
			link: 'https://mail.google.com/',
		},
		{
			id: '3',
			name: 'Youtube',
			icon: 'youtube',
			link: 'https://youtube.com/',
		},
		{
			id: '4',
			name: 'Gemini',
			icon: 'bot',
			link: 'https://gemini.google.com/',
		},
	],

	secondButtonsContainer: [
		{
			id: '1',
			name: 'Spotify',
			icon: 'headphones',
			link: 'https://open.spotify.com/',
		},
		{
			id: '2',
			name: 'Telegram',
			icon: 'send',
			link: 'https://web.telegram.org/',
		},
		{
			id: '3',
			name: 'Figma',
			icon: 'figma',
			link: 'https://figma.com/',
		},
	],

	// ┬  ┬┌─┐┌┬┐┌─┐
	// │  │└─┐ │ └─┐
	// ┴─┘┴└─┘ ┴ └─┘

	// First Links Container
	firstlistsContainer: [
		{
			title: 'Chill / Beats',
			icon: 'music',
			id: '1',
			links: [
				{
					name: 'Lo-Fi Mix',
					link: 'https://open.spotify.com/collection/tracks',
				},
				{
					name: 'Synthwave',
					link: 'https://open.spotify.com/playlist/0mc3zvPAJ4pmhr8JzXx2wO',
				},
				{
					name: 'Phonk',
					link: 'https://open.spotify.com/playlist/37i9dQZF1E4zEC2JuQ6F9V',
				},
				{
					name: 'Gym Playlist',
					link: 'https://open.spotify.com/playlist/37i9dQZF1E4x1anUu3sHVb',
				},
			],
		},
		{
			title: 'Dev Tools',
			icon: 'layers',
			id: '2',
			links: [
				{
					name: 'Linkedin',
					link: 'https://www.linkedin.com',
				},
				{
					name: 'DevDocs',
					link: 'https://devdocs.io/',
				},
				{
					name: 'Npm',
					link: 'https://www.npmjs.com/',
				},
				{
					name: 'Transform.tools',
					link: 'https://transform.tools/',
				},
			],
		},
	],

	// Second Links Container
	secondListsContainer: [
		{
			title: 'Community',
			icon: 'message-square',
			id: '1',
			links: [
				{
					name: 'Spotify',
					link: 'https://open.spotify.com/',
				},
				{
					name: 'Reddit',
					link: 'https://www.reddit.com',
				},
				{
					name: 'Uiverse.io',
					link: 'https://uiverse.io/',
				},
			],
		},
		{
			title: 'Code / Specs',
			icon: 'code',
			id: '2',
			links: [
				{
					name: 'Front',
					link: 'https://www.reddit.com/r/Frontend/',
				},
				{
					name: 'Rust',
					link: 'https://www.reddit.com/r/rust/',
				},
				{
					name: 'Go',
					link: 'https://www.reddit.com/r/golang/',
				},
				{
					name: 'Repos',
					link: 'https://github.com/ridospapitos',
				},
			],
		},
	],
};