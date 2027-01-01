<script lang="ts">
    let { mode }: { mode: "dark" | "light" } = $props();
</script>

<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
>

    {#if mode === "dark"}
        <path d="M20.9 13.4A9 9 0 0 1 10.6 3.1
                 A9 9 0 1 0 20.9 13.4Z" />
    {:else}
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2V5 M12 19V22
                 M2 12H5 M19 12H22
                 M5 5L7 7 M17 17L19 19
                 M5 19L7 17 M17 7L19 5" />
    {/if}
</svg>

<style>
    svg {
        width: 1.25rem;
        height: 1.25rem;
    }
</style>
