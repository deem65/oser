<script lang="ts">
    import "@fontsource-variable/geist";
    import "@fontsource-variable/crimson-pro";
    import "@fontsource-variable/crimson-pro/wght-italic.css";
    import "@fontsource-variable/jetbrains-mono";
</script>

<style>
    :global(:root) {
        --font-interface: "Geist Variable", sans-serif;
        --font-content: "Crimson Pro Variable", serif;
        --font-code: "JetBrains Mono Variable", monospace;

        --background: #080808;
        --foreground: #eeeeee;

        --border: #aaaaaa;

        --gold: #f4dd88;
        --cyan: #64e5f1;
        --blue: #aacbff;

        --muted: #999999;

        --duration: 400ms;

        /* function approximation f(x) = x^2(3-2x) */
        --smoothstep: cubic-bezier(0.333, 0, 0.667, 1);
    }

    :global(body) {
        margin: 0;
        background-color: var(--background);
        color: var(--foreground);
        font-family: var(--font-interface);
    }

    :global(*) {
        box-sizing: border-box;
    }

    :global(button),
    :global(input),
    :global(textarea) {
        font: inherit;
    }
</style>