<script lang="ts">
    import Topbar from "./global/topbar.svelte";
    import Navigator from "./content/navigator.svelte";
    import Article from "./content/article.svelte";
    import Exercise from "./content/exercise.svelte";
    import Studio from "./studio/studio.svelte";
    import Global from "../global.svelte";
    import { Layout } from "./global/layout.svelte";
    import { Theme } from "../theme.svelte";
    import { onMount } from "svelte";

    const theme = new Theme();
    const layout = new Layout();

    onMount(() => theme.init());
</script>

<style>
    main {
        position: fixed;
        inset: var(--topbar-height) 0 0;
        overflow: hidden;
        --sidebar-width: 20%;
    }

    .exercise,
    .article,
    .navigator,
    .studio {
        position: absolute;
        inset: 0;
        background: var(--background);
        overflow: auto;
    }

    .exercise,  
    .navigator {
        width: var(--sidebar-width);
    }

    .article {
        left: var(--sidebar-width);
    }

    .navigator {
        border-right: 1px solid var(--border);
        transform: translateX(-100%);
        transition: transform var(--duration) var(--smoothstep);
    }

    [data-view="read"] .navigator {
        transform: translateX(0%);
    }

    .studio {
        border-left: 1px solid var(--border);
        transition: left var(--duration) var(--smoothstep);
    }

    [data-view="read"] .studio {
        left: 100%;
    }

    [data-view="split"] .studio {
        left: var(--sidebar-width);
    }

    [data-view="focus"] .studio {
        left: 0%;
    }
</style>

<Global />

<Topbar layout={layout} theme={theme}/>

<main data-view={layout.view}>
    <div class="exercise" inert={layout.view !== "split"}>
        <Exercise />
    </div>

    <div class="article" inert={layout.view !== "read"}>
        <Article />
    </div>

    <div class="navigator" inert={layout.view !== "read"}>
        <Navigator />
    </div>

    <div class="studio" inert={layout.view === "read"}>
        <Studio />
    </div>
</main>