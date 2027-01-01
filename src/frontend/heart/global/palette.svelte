<script lang="ts">
    import type { Theme } from "../../theme.svelte";

    let { theme }: { theme: Theme } = $props();
</script>

<div class="palette">
    {#each theme.accents as accent}
        <input
            type="color"
            value={theme.getColor(accent)}
            oninput={(event) => theme.setColor(accent, event.currentTarget.value)}
            title={accent}
        />
    {/each}
</div>

<style>
    .palette {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    input {
        appearance: none;
        width: 0.875rem;
        height: 0.875rem;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
    }

    input::-webkit-color-swatch-wrapper {
        padding: 0;
    }

    input::-webkit-color-swatch {
        border: none;
        border-radius: 50%;
    }

    input::-moz-color-swatch {
        border: none;
        border-radius: 50%;
    }
</style>