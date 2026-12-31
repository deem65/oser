<script lang="ts">
    import type { Layout } from "./layout.svelte";

    let { layout }: { layout: Layout } = $props();
</script>

<header>
    <button
        data-view={layout.view}
        onclick={() => layout.swipe()}
    >

        <!-- Temporary SVG, EXTRACT to assets/fonts/ -->
        <svg
            width="120"
            height="40"
            viewBox="0 0 120 40"
            fill="none"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <!-- Reader -->
            <g stroke="var(--gold)">
                <path d="M30 14 Q23 9 15 12 V27 Q23 24 30 29" />
                <path d="M30 14 Q37 9 45 12 V27 Q37 24 30 29" />
                <path d="M30 14 V29" />
                <path d="M15 30 Q23 27 30 32 Q37 27 45 30" />
            </g>

            <!-- Studio -->
            <g stroke="var(--cyan)" stroke-width="2">
                <path d="M78 12 L90 20 L78 28" />
                <path d="M93 28 H105" />
            </g>

            <!-- Separators -->
            <defs>
                <linearGradient id="separator" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="white" stop-opacity="0" />
                    <stop offset="50%" stop-color="white" stop-opacity=".5" />
                    <stop offset="100%" stop-color="white" stop-opacity="0" />
                </linearGradient>
            </defs>

            <g fill="url(#separator)">
                <rect x="0" y="0" width="1" height="40" />
                <rect x="60" y="0" width="1" height="40" />
                <rect x="119" y="0" width="1" height="40" />
            </g>
        </svg>

        <div class="indicator"></div>
    </button>
</header>

<style>
    header {
        position: fixed;
        inset: 0 0 auto;
        height: var(--topbar-height);
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        padding: 0 16px;
        background: var(--background);
        border-bottom: 1px solid var(--border);
        z-index: 10;
    }

    button {
        position: relative;
        display: block;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        grid-column: 2;
        width: 96px;
    }

    svg {
        display: block;
        width: 100%;
        height: auto;
    }

    .indicator::before {
        top: 0;
    }

    .indicator::after {
        bottom: 0;
    }

    .indicator::before,
    .indicator::after {
        content: "";
        position: absolute;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(
            90deg,
            transparent,
            white,
            transparent
        );
    }

    .indicator {
        position: absolute;
        inset: 0;
        margin: auto;
        width: 40%;
        transition: transform var(--duration) var(--smoothstep);
        pointer-events: none;
    }

    [data-view="read"] .indicator {
        transform: translateX(-62.5%);
    }   



    [data-view="focus"] .indicator {
        transform: translateX(62.5%);
    }
</style>