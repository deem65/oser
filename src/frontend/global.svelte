<script lang="ts">
    import "@fontsource-variable/geist";
    import "@fontsource-variable/crimson-pro";
    import "@fontsource-variable/crimson-pro/wght-italic.css";
    import "@fontsource-variable/jetbrains-mono";
</script>

<style>
    /* for css globally use rem units instead of px */
    :global(:root) {
        /* can't use `scale` because of codemirror */
        font-size: 150%;

        --topbar-height: 3rem;

        --font-interface: "Geist Variable", sans-serif;
        --font-content: "Crimson Pro Variable", serif;
        --font-code: "JetBrains Mono Variable", monospace;

        --background: #080808;
        --foreground: #eeeeee;

        --border: #aaaaaa;

        /* will be global customizable colors later */
        --gold: #f4dd88;
        --cyan: #64e5f1;
        --blue: #aacbff;

        --muted: #999999;

        --duration: 400ms;

        /* function approximation f(x) = x^2(3-2x) */
        --smoothstep: cubic-bezier(0.333, 0, 0.667, 1);

        --syntax-keyword: var(--blue);
        --syntax-type: var(--cyan);
        --syntax-string: var(--gold);
        --syntax-number: var(--gold);
        --syntax-definition: var(--gold);
        --syntax-preprocessor: var(--blue);
        --syntax-comment: #808080;
        /* code mirror does not support namespaces - implement yourself */
        --syntax-namespace: #b8a7df;
    }

    :global(:root[data-theme="light"]) {
        --background: #ffffff;
        --foreground: #080808;

        color-scheme: light;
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