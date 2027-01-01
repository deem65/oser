<script lang="ts">
    import type { Layout } from "./layout.svelte";
    import type { Theme } from "../../theme.svelte";
    import Palette from "./palette.svelte";
    import ThemeIcon from "../../assets/icons/theme.svelte";
    import SwipeIcon from "../../assets/icons/swipe.svelte";

    let { layout, theme }: { layout: Layout; theme: Theme; } = $props();
</script>

<header>
    <button class="swipe" onclick={() => layout.swipe()}>
        <SwipeIcon view={layout.view} />
    </button>

    <div class="controls">
        <Palette {theme} />

        <button class="theme-toggle" onclick={() => theme.toggle()}>
            <ThemeIcon mode={theme.mode} />
        </button>
    </div>
</header>

<style>
    header {
        position: fixed;
        inset: 0 0 auto;
        height: var(--topbar-height);
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        padding: 0 1rem;
        background: var(--background);
        border-bottom: 1px solid var(--border);
        z-index: 10;
    }

    .controls {
        grid-column: 3;
        grid-row: 1;
        justify-self: end;
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .swipe {
        position: relative;
        display: block;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        grid-column: 2;
        width: 6rem;
        grid-row: 1;
    }

    .theme-toggle {
        display: grid;
        place-items: center;
        padding: 0;
        width: 2rem;
        height: 2rem;
        border: none;
        background: transparent;
        color: var(--foreground);
        cursor: pointer;
    }
</style>