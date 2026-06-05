<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
	<title>Contact - Lucky21Labs</title>
</svelte:head>

<div class="section section--tight">
	<div class="wrap">
		<span class="eyebrow" use:reveal>Get in touch</span>
		<h1 class="display h-lg" use:reveal style="margin:16px 0 0">Let's talk.</h1>
	</div>
</div>

<div class="section--tight" style="padding-top:0">
	<div class="wrap split" style="align-items:start; gap:clamp(40px,6vw,96px)">
		<div class="stack-lg">
			<p class="lede" use:reveal>
				Whether you have a project in mind, a question about one of our apps, a
				press enquiry, or just want to say hello - we'd love to hear from you.
			</p>
			<div use:reveal>
				<a class="btn btn-primary" href="mailto:hello@lucky21labs.com">Send an email <span class="arr">→</span></a>
			</div>
			<p class="muted" use:reveal style="font-size:15px">
				Or write to us at <strong style="color:var(--ink)"><a href="mailto:hello@lucky21labs.com">hello@lucky21labs.com</a></strong>
			</p>
		</div>
		<div class="stack-lg">
			<div class="card" use:reveal style="padding:32px">
				<h3 class="display h-sm" style="margin-bottom:10px">App support</h3>
				<p class="muted" style="font-size:15px; line-height:1.65">
					For help with Togu apps or other products, include the app name and your iOS
					or Android version so we can get you sorted quickly.
				</p>
				<a class="btn-quiet" href="mailto:support@lucky21labs.com" style="display:inline-block; margin-top:18px; color:var(--accent); font-weight:600">support@lucky21labs.com →</a>
			</div>
			<div class="card" use:reveal style="padding:32px">
				<h3 class="display h-sm" style="margin-bottom:10px">Press &amp; partnerships</h3>
				<p class="muted" style="font-size:15px; line-height:1.65">
					For media enquiries, partnership ideas, or anything business-related,
					reach out directly.
				</p>
				<a class="btn-quiet" href="mailto:press@lucky21labs.com" style="display:inline-block; margin-top:18px; color:var(--accent); font-weight:600">press@lucky21labs.com →</a>
			</div>
		</div>
	</div>
</div>
