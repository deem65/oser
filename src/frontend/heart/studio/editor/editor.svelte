<script lang="ts">
    import { onMount } from "svelte";
    import type { Editor } from "./editor";

    import "codemirror/lib/codemirror.css";

    let { editor }: { editor: Editor } = $props();

    let container: HTMLDivElement;

    onMount(() => {
        editor.init(container);
        
        // destruction
        return editor.deinit;
    });
</script>

<div bind:this={container}></div>

<style>
    div {
        height: 100%;
    }

    /* global to target dynamically created elements by code mirror */
    div :global(.CodeMirror) {
        height: 100%;
        background: var(--background);
        color: var(--foreground);
        font-family: var(--font-code);
        font-size: 1rem;
    }

    /* syntax coloring (missing namespaces) */
    div :global(.cm-s-default .cm-keyword) {
        color: var(--syntax-keyword);
    }

    div :global(.cm-s-default .cm-type) {
        color: var(--syntax-type);
    }

    div :global(.cm-s-default .cm-string),
    div :global(.cm-s-default .cm-string-2) {
        color: var(--syntax-string);
    }

    div :global(.cm-s-default .cm-number),
    div :global(.cm-s-default .cm-atom) {
        color: var(--syntax-number);
    }

    div :global(.cm-s-default .cm-def) {
        color: var(--syntax-definition);
    }

    div :global(.cm-s-default .cm-comment) {
        color: var(--syntax-comment);
    }

    div :global(.cm-s-default .cm-meta) {
        color: var(--syntax-preprocessor);
    }

    div :global(.cm-s-default .cm-variable),
    div :global(.cm-s-default .cm-variable-2),
    div :global(.cm-s-default .cm-variable-3),
    div :global(.cm-s-default .cm-operator) {
        color: var(--foreground);
    }

    div :global(.CodeMirror-cursor) {
        border-left: 1px solid var(--foreground);
    }

    div :global(.CodeMirror-selected) {
        background: #263449;
    }

    div :global(.CodeMirror-focused .CodeMirror-selected) {
        background: #34465e;
    }
</style>