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
 * !!! IMPORTANT: These are drafted for review by a qualified attorney.
 *     Do not treat them as legal advice or as final. Have them reviewed
 *     before publishing, especially if you operate in regulated
 *     jurisdictions or handle EU/UK/California user data. !!!
 */

export const privacyPolicy: LegalDoc = {
	kind: 'privacy',
	title: 'Privacy Policy',
	updated: 'June 4, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p>Lucky21Labs, LLC ("we," "us," or "our") builds small, focused software. This Privacy Policy explains how our apps handle your information. Each product has its own policy tailored to how it works - the links below will take you there.</p><ul><li><a href="/legal/privacy">Togu line - Privacy Policy</a></li></ul><p>If you use one of our apps, the product-specific policy applies. This page provides a high-level overview and governs where no product-specific policy exists.</p>'
		},
		{
			id: 'principle',
			heading: 'Our principle',
			body: '<p>We believe privacy is not a feature - it is a baseline. Our apps are designed to collect only what is strictly necessary to function. We do not sell your data, we do not serve ads, and we do not use your content to train AI models.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact',
			body: '<p>If you have questions about this policy or about your data in any Lucky21Labs product, contact us at <strong><a href="mailto:privacy@lucky21labs.com">privacy@lucky21labs.com</a></strong>.</p>'
		}
	]
};

export const termsOfUse: LegalDoc = {
	kind: 'terms',
	title: 'Terms & Conditions',
	updated: 'March 30, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p>These terms and conditions apply to the applications created by Lucky21Labs, LLC as a commercial service.</p>'
		},
		{
			id: 'acceptance',
			heading: 'Acceptance of Terms',
			body: '<p>Upon downloading or using the Application, you are automatically agreeing to these terms. Please read them carefully before using the Application.</p>'
		},
		{
			id: 'license',
			heading: 'License and Restrictions',
			body: '<p>Unauthorized copying, modification of the Application, any part of the Application, or our trademarks is strictly prohibited. Any attempts to extract the source code of the Application, translate the Application into other languages, or create derivative versions are not permitted. All trademarks, copyrights, database rights, and other intellectual property rights related to the Application remain the property of the Service Provider.</p>'
		},
		{
			id: 'modifications',
			heading: 'Modifications and Charges',
			body: '<p>The Service Provider is dedicated to ensuring that the Application is as beneficial and efficient as possible. As such, they reserve the right to modify the Application or charge for services at any time and for any reason. The Service Provider assures you that any charges for the Application or its services will be clearly communicated to you.</p>'
		},
		{
			id: 'data-security',
			heading: 'Data and Device Security',
			body: '<p>The Application stores and processes personal data that you have provided to the Service Provider in order to provide the Service. It is your responsibility to maintain the security of your phone and access to the Application. The Service Provider strongly advises against jailbreaking or rooting your phone, which could expose your device to malware, viruses, malicious programs, compromise security features, and cause the Application to malfunction.</p>'
		},
		{
			id: 'connectivity',
			heading: 'Connectivity and Availability',
			body: '<p>Please be aware that the Service Provider does not assume responsibility for certain aspects. Some functions of the Application require an active internet connection, which can be Wi-Fi or provided by your mobile network provider. The Service Provider cannot be held responsible if the Application does not function at full capacity because of lack of access to Wi-Fi or because you have exhausted your data allowance.</p>'
		},
		{
			id: 'carrier-charges',
			heading: 'Carrier Charges',
			body: '<p>If you are using the Application outside of a Wi-Fi area, your mobile network provider\'s agreement terms still apply. You may incur charges from your mobile provider for data usage during your connection to the Application or other third-party charges. By using the Application, you accept responsibility for any such charges, including roaming data charges if you use the Application outside of your home territory without disabling data roaming. If you are not the bill payer for the device, it is assumed that you have obtained permission from the bill payer.</p>'
		},
		{
			id: 'device-responsibility',
			heading: 'Device Responsibility',
			body: '<p>Similarly, the Service Provider cannot always assume responsibility for your usage of the Application. For example, it is your responsibility to ensure that your device remains charged. If your device runs out of battery and you are unable to access the Service, the Service Provider cannot be held responsible.</p>'
		},
		{
			id: 'disclaimer',
			heading: 'Disclaimer of Liability',
			body: '<p>While the Service Provider strives to ensure that the Application is updated and accurate at all times, they rely on third parties to provide certain information. The Service Provider accepts no liability for any loss, direct or indirect, that you experience as a result of relying entirely on this functionality of the Application.</p>'
		},
		{
			id: 'termination',
			heading: 'Updates and Termination',
			body: '<p>The Service Provider may update the Application at some point. The Application is currently available according to the requirements of the operating system, and those requirements may change. You may need to download updates if you want to continue using the Application. The Service Provider does not guarantee that it will always update the Application to remain relevant to you or compatible with the operating system version installed on your device. The Service Provider may also stop providing the Application and may terminate its use at any time without prior notice. Unless otherwise stated, upon termination, the rights and licenses granted to you in these terms will end and you must stop using the Application and, if necessary, delete it from your device.</p>'
		},
		{
			id: 'changes',
			heading: 'Changes to These Terms and Conditions',
			body: '<p>The Service Provider may periodically update these Terms and Conditions. You are advised to review this page regularly for any changes. The Service Provider will notify you of any changes by posting the new Terms and Conditions on this page.</p><p>These Terms and Conditions are effective as of March 30, 2026.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact Us',
			body: '<p>If you have any questions or suggestions about these Terms and Conditions, please contact the Service Provider at <a href="mailto:support@lucky21labs.com">support@lucky21labs.com</a>.</p>'
		}
	]
};

export const toguPrivacyPolicy: LegalDoc = {
	kind: 'privacy-togu',
	title: 'Privacy Policy',
	updated: 'March 30, 2026',
	sections: [
		{
			id: 'overview',
			heading: 'Overview',
			body: '<p>This privacy policy applies to the Togu line of iOS applications created by Lucky21Labs, LLC as a commercial service.</p>'
		},
		{
			id: 'collect',
			heading: 'What information does the Application obtain and how is it used?',
			body: '<p>The Application does not obtain any information when you download and use it. Registration is not required to use the Application.</p>'
		},
		{
			id: 'location',
			heading: 'Does the Application collect precise real time location information of the device?',
			body: '<p>This Application does not collect precise information about the location of your mobile device.</p>'
		},
		{
			id: 'third-parties',
			heading: 'Do third parties see and/or have access to information obtained by the Application?',
			body: '<p>Since the Application does not collect any information, no data is shared with third parties.</p>'
		},
		{
			id: 'opt-out',
			heading: 'What are my opt-out rights?',
			body: '<p>You can stop all collection of information by the Application easily by uninstalling it. You may use the standard uninstall processes available as part of your mobile device or via the mobile application marketplace or network.</p>'
		},
		{
			id: 'children',
			heading: 'Children',
			body: '<p>The Application is not used to knowingly solicit data from or market to children under the age of 13.</p><p>The Service Provider does not knowingly collect personally identifiable information from children. The Service Provider encourages all children to never submit any personally identifiable information through the Application and/or Services. The Service Provider encourages parents and legal guardians to monitor their children\'s Internet usage and help enforce this Policy by instructing their children never to provide personally identifiable information without permission. If you have reason to believe that a child has provided personally identifiable information through the Application and/or Services, please contact the Service Provider at <a href="mailto:support@lucky21labs.com">support@lucky21labs.com</a> so the necessary actions can be taken. You must also be at least 16 years of age to consent to the processing of your personally identifiable information in your country, or have that consent provided by a parent or guardian where applicable.</p>'
		},
		{
			id: 'security',
			heading: 'Security',
			body: '<p>The Service Provider is concerned about safeguarding the confidentiality of your information. However, since the Application does not collect any information, there is no risk of your data being accessed by unauthorized individuals.</p>'
		},
		{
			id: 'changes',
			heading: 'Changes',
			body: '<p>This Privacy Policy may be updated from time to time for any reason. The Service Provider will notify you of any changes by updating this page. You are advised to consult this Privacy Policy regularly for any changes, as continued use is deemed approval of all changes.</p><p>This Privacy Policy is effective as of March 30, 2026.</p>'
		},
		{
			id: 'consent',
			heading: 'Your Consent',
			body: '<p>By using the Application, you are consenting to the processing of your information as set forth in this Privacy Policy now and as amended by the Service Provider.</p>'
		},
		{
			id: 'contact',
			heading: 'Contact Us',
			body: '<p>If you have any questions regarding privacy while using the Application, or questions about the practices, please contact the Service Provider via email at <a href="mailto:support@lucky21labs.com">support@lucky21labs.com</a>.</p>'
		}
	]
};

export const legalDocs: Record<string, LegalDoc> = {
	privacy: privacyPolicy,
	terms: termsOfUse,
	'privacy-togu': toguPrivacyPolicy
};

export function getLegalDoc(kind: string): LegalDoc | undefined {
	return legalDocs[kind];
}
