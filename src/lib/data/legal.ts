export interface LegalSection {
	id: string;
	heading: string;
	body: string;
}

export interface LegalDoc {
	kind: string;
	title: string;
	updated: string;
	sections: LegalSection[];
}

/**
 * Legal content for Lucky21Labs
 *
 * !!! TODO: Replace ALL placeholder text with reviewed, jurisdiction-appropriate
 *     policies before publishing to production. The structure and section
 *     headings are a starting point only. !!!
 */

export const privacyPolicy: LegalDoc = {
	kind: 'privacy',
	title: 'Privacy Policy',
	updated: 'May 29, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> This is placeholder copy for the Lucky21Labs privacy policy. Replace it with your reviewed, jurisdiction-appropriate language before publishing. The structure below mirrors a typical app-studio policy and is a useful starting point.</p><p>In plain terms: our apps are built to collect as little as possible. Most of the Togu line never sends your data anywhere because it all runs on your device.</p>'
		},
		{
			id: 'collect',
			heading: 'Information we collect',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Describe the categories of data each product collects, if any. For on-device Togu apps this is typically <strong>none</strong>. For Sorina, list account details and any content stored to sync between partners.</p><ul><li>Account information (placeholder)</li><li>Usage diagnostics, if enabled (placeholder)</li><li>Content you create or share (placeholder)</li></ul>'
		},
		{
			id: 'use',
			heading: 'How we use information',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Explain the purposes: providing the service, syncing between devices, responding to support requests. State clearly that you do not sell personal data and do not train models on user content.</p>'
		},
		{
			id: 'sharing',
			heading: 'Sharing & disclosure',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> List any processors or third parties (e.g. Apple, Google for delivery and payments) and the limited circumstances under which data may be disclosed.</p>'
		},
		{
			id: 'retention',
			heading: 'Data retention',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> State how long data is kept and how users can request deletion.</p>'
		},
		{
			id: 'rights',
			heading: 'Your rights',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Summarize applicable rights (access, correction, deletion, portability) and how to exercise them.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Provide a contact address for privacy enquiries. Placeholder: <strong>privacy@lucky21labs.com</strong>.</p>'
		}
	]
};

export const termsOfUse: LegalDoc = {
	kind: 'terms',
	title: 'Terms of Use',
	updated: 'May 29, 2026',
	sections: [
		{
			id: 'acceptance',
			heading: 'Acceptance of terms',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> This is placeholder copy for the Lucky21Labs terms of use. Replace it with your reviewed language before publishing. By using our apps and services you agree to terms like these.</p>'
		},
		{
			id: 'license',
			heading: 'License to use',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Describe the license granted to users and any restrictions (no reverse engineering, no resale, etc.).</p>'
		},
		{
			id: 'purchases',
			heading: 'Purchases',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Explain one-time purchases on the Togu line, how payments are handled through the App Store, and your refund stance.</p>'
		},
		{
			id: 'conduct',
			heading: 'Acceptable use',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Set expectations for acceptable use, especially for shared/social features in Sorina.</p>'
		},
		{
			id: 'ip',
			heading: 'Intellectual property',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Clarify ownership of the software and of user-generated content.</p>'
		},
		{
			id: 'disclaimer',
			heading: 'Disclaimers & liability',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Standard warranty disclaimers and limitation of liability language goes here.</p>'
		},
		{
			id: 'changes',
			heading: 'Changes to these terms',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Explain how and when terms may change and how users will be notified.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact',
			body: '<p><strong>TODO: Replace with reviewed terms.</strong> Provide a contact address. Placeholder: <strong>legal@lucky21labs.com</strong>.</p>'
		}
	]
};

export const toguPrivacyPolicy: LegalDoc = {
	kind: 'privacy-togu',
	title: 'Togu Privacy Policy',
	updated: 'May 29, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> This privacy policy applies to the Togu line of iOS apps made by Lucky21Labs. Replace with your reviewed, jurisdiction-appropriate language before publishing.</p><p>The short version: Togu apps do not collect, store, or transmit your personal data. Everything runs on your device.</p>'
		},
		{
			id: 'no-collection',
			heading: 'What we collect (nothing)',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Togu apps process your photos, videos, and media entirely on-device. No data is uploaded, no account is required, and no analytics SDK is embedded.</p><ul><li>No account or sign-in required</li><li>No crash analytics or telemetry</li><li>No advertising identifiers</li><li>No location data</li></ul>'
		},
		{
			id: 'on-device',
			heading: 'On-device processing',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> All image and video processing happens locally using on-device compute. Your media is never transmitted to Lucky21Labs or any third party for processing.</p>'
		},
		{
			id: 'purchases',
			heading: 'Purchases',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Purchases are handled entirely by Apple via the App Store. Lucky21Labs does not receive or store payment information. Refer to Apple\'s privacy policy for details on how App Store purchases are handled.</p>'
		},
		{
			id: 'changes',
			heading: 'Changes to this policy',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> If we update this policy, the revised version will be posted here with a new effective date. Because Togu apps collect no data, significant changes are unlikely.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Questions about this policy: <strong>privacy@lucky21labs.com</strong></p>'
		}
	]
};

export const sorinaPrivacyPolicy: LegalDoc = {
	kind: 'privacy-sorina',
	title: 'Sorina Privacy Policy',
	updated: 'May 29, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> This privacy policy applies to Sorina for iOS and Android, made by Lucky21Labs. Replace with your reviewed, jurisdiction-appropriate language before publishing.</p><p>Sorina is a shared app - it requires an account and stores some data to sync between partners. We take that responsibility seriously.</p>'
		},
		{
			id: 'collect',
			heading: 'Information we collect',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> To provide the Sorina service, we collect and store:</p><ul><li><strong>Account information</strong> - email address used to create your account</li><li><strong>Partner pairing</strong> - an anonymised identifier to link your account with your partner</li><li><strong>App content</strong> - prompts, check-in responses, and shared rituals you create</li><li><strong>Usage data</strong> - basic app interaction logs used to improve the product (no third-party analytics)</li></ul>'
		},
		{
			id: 'how-used',
			heading: 'How we use your data',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> We use the data we collect only to provide the Sorina service - syncing content between you and your partner and delivering the app experience. We do not sell your data, share it with advertisers, or use it to train machine learning models.</p>'
		},
		{
			id: 'sharing',
			heading: 'Sharing and disclosure',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Your relationship data is shared only with your connected partner within Sorina. We use Apple and Google infrastructure for app delivery. We do not share personal data with third parties beyond what is strictly necessary to operate the service.</p>'
		},
		{
			id: 'retention',
			heading: 'Data retention and deletion',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Your data is retained while your account is active. You can request deletion of your account and all associated data at any time from within the app or by contacting privacy@lucky21labs.com. Deletion is processed within 30 days.</p>'
		},
		{
			id: 'security',
			heading: 'Security',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Data is encrypted in transit and at rest. Access to production systems is strictly limited. We follow industry-standard practices for protecting your information.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact',
			body: '<p><strong>TODO: Replace with reviewed policy.</strong> Questions about this policy or requests about your data: <strong>privacy@lucky21labs.com</strong></p>'
		}
	]
};

export const legalDocs: Record<string, LegalDoc> = {
	privacy: privacyPolicy,
	terms: termsOfUse,
	'privacy-togu': toguPrivacyPolicy,
	'privacy-sorina': sorinaPrivacyPolicy
};

export function getLegalDoc(kind: string): LegalDoc | undefined {
	return legalDocs[kind];
}
