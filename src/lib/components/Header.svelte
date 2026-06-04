<script lang="ts">
import {
    page
} from "$app/stores";
import {
    navScroll
} from "$lib/actions/navScroll";
let mobileOpen = $state(false);

function toggleMenu() {
    mobileOpen = !mobileOpen;
}

function closeMenu() {
    mobileOpen = false;
}

let route = $derived(String($page.url.pathname));
</script>

<header class="nav" use:navScroll>
    <div class="nav__inner">
        <a class="brand" href="/" onclick={closeMenu}>
            <img class="brand__mark" src="/logo.svg" alt="Lucky21Labs" />
            <span class="brand__name">Lucky<b>21</b>Labs</span>
        </a>
        <button
            class="nav__burger"
            id="burger"
            aria-label="Menu"
            onclick={toggleMenu}><span></span></button
            >
            <nav class="nav__links" class:open={mobileOpen}>
                <a
                    class="nav__link"
                    class:is-active={route.startsWith("/togu")}
                    href="/togu/"
                    onclick={closeMenu}>Togu</a
                    >
                    <a
                        class="nav__link"
                        class:is-active={route === "/sorina" || route === "/sorina/"}
                        href="/sorina/"
                        onclick={closeMenu}>Sorina</a>
                    <a class="nav__link" href="/#studio" onclick={closeMenu}>Studio</a>
                    <a
                        class="nav__link"
                        class:is-active={route === "/contact" || route === "/contact/"}
                        href="/contact/"
                        onclick={closeMenu}>Contact</a
                        >
                        <a
                            class="btn btn-primary nav__cta"
                            href="/#product-showcase"
                            onclick={closeMenu}
                            >
                            See the apps <span class="arr">→</span></a
                            >
                            </nav>
                            </div>
                            </header>
