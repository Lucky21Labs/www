export interface AppFeature {
	icon: string;
	heading: string;
	text: string;
}

export type AppStatus = 'live' | 'testing' | 'planned';

export interface AppCTA {
	label: string;
	href: string;
}

export interface App {
	slug: string;
	name: string;
	status: AppStatus;
	statusLabel: string;
	platform: string;
	tagline: string;
	cta: AppCTA;
	imageUrl: string;
	feats: AppFeature[];
	appImage?: string;
	bgColor?: string;
	group?: string;
	iosLink?: string;
}

export const apps: App[] = [
	{
		slug: 'image-resizer',
		name: 'Togu Image Resizer',
		status: 'live',
		statusLabel: 'Live on the App Store',
		imageUrl: '/togu-image-resizer.svg',
		appImage: '/togu-image-resizer-app.png',
		platform: 'iOS',
		group: 'togu',
		bgColor: 'var(--brand-dark)',
		iosLink: 'https://apps.apple.com/app/id6761208179',
		tagline:
			'Resize, crop, and convert images to exactly the dimensions you need - instantly, and entirely on your device.',
		cta: { label: 'Download on the App Store', href: 'https://apps.apple.com/app/id6761208179' },
		feats: [
			{ icon: '⤢', heading: 'Pixel-perfect resizing', text: 'Set exact dimensions, percentages, or presets for any platform. No guessing.' },
			{ icon: '◳', heading: 'Batch in one tap', text: 'Resize a whole album at once. Your originals are never touched.' },
			{ icon: '⇆', heading: 'Format conversion', text: 'JPEG, PNG, HEIC, WebP - convert between them without losing control of quality.' },
			{ icon: '⛁', heading: 'Stays on your phone', text: 'Everything happens locally. Nothing uploads, nothing leaves your device.' }
		]
	},
	{
		slug: 'media-watermarker',
		name: 'Togu Media Watermarker',
		status: 'live',
		statusLabel: 'Live on the App Store',
		platform: 'iOS',
		group: 'togu',
		imageUrl: '/togu-watermarker.svg',
		appImage: '/togu-watermarker-app.png',
		bgColor: 'var(--brand-dark)',
		iosLink: 'https://apps.apple.com/app/id6762300208',
		tagline:
			'Stamp photos and videos with text or logo watermarks - protect your work without surrendering it to the cloud.',
		cta: { label: 'Download on the app store', href: 'https://apps.apple.com/app/id6762300208' },
		feats: [
			{ icon: '©', heading: 'Text & logo marks', text: 'Add custom text or drop in your own logo, with full control over size and opacity.' },
			{ icon: '▦', heading: 'Tile or place', text: 'Repeat a watermark across the frame or position a single mark exactly where you want it.' },
			{ icon: '▶', heading: 'Photos and video', text: 'Works on both - watermark a clip as easily as a still.' },
			{ icon: '⛁', heading: 'Fully on-device', text: 'Your media is processed locally. We never see it.' }
		]
	},
	{
		slug: 'face-edit',
		name: 'Togu Face Edit',
		status: 'planned',
		statusLabel: 'In planning',
		platform: 'iOS',
		group: 'togu',
		imageUrl: '/togu-face-edit.svg',
		bgColor: 'var(--brand-dark)',
		tagline:
			'A respectful face editor built on local AI inference. Subtle, natural adjustments - computed entirely on your device.',
		cta: { label: 'Get notified', href: '#' },
		feats: [
			{ icon: '◉', heading: 'Local face AI', text: 'Detection and editing run on-device. Your face is never uploaded to anyone.' },
			{ icon: '◑', heading: 'Natural, not uncanny', text: 'Adjustments that enhance rather than erase - you, but on a good day.' },
			{ icon: '⚙', heading: 'Full control', text: 'Every effect is tunable. Nothing happens that you didn\'t ask for.' },
			{ icon: '⛁', heading: 'No cloud, ever', text: 'On-device only. The most personal photos deserve the strongest privacy.' }
		]
	}
];

export function getAppBySlug(slug: string): App | undefined {
	return apps.find((a) => a.slug === slug);
}

export function getOtherApps(slug: string, limit = 3): App[] {
	return apps.filter((a) => a.slug !== slug).slice(0, limit);
}

export const STATUS_LABELS: Record<AppStatus, string> = {
	live: 'Live',
	testing: 'In testing',
	planned: 'Planned'
};
