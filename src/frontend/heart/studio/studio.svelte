<script lang="ts">
    import EditorComponent from "./editor/editor.svelte";
    import Terminal from "./terminal/terminal.svelte";
    import { Editor } from "./editor/editor";

    const editor = new Editor();

    let isTerminalOpen = $state(true);
</script>

<section>
    <div class="editor">
        <EditorComponent editor={editor} />
    </div>

    <div class="terminal" class:collapsed={!isTerminalOpen}>
        <button onclick={() => isTerminalOpen = !isTerminalOpen}>
            <!-- temp icon -->
            <svg width="20" height="20" viewBox="0 0 20 20">
                <path
                    d="M3 7 L10 14 L17 7"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                />
            </svg>
        </button>

        <div hidden={!isTerminalOpen}>
            <Terminal />
        </div>
    </div>
</section>

<style>
    section {
        display: flex;
        flex-direction: column;
        height: 100%;
        font-family: var(--font-code);
    }

    .editor {
        flex: 1;
        min-height: 0;
    }

    .terminal {
        position: relative;
        height: 20%;
        flex-shrink: 0;
        min-height: 0;
        overflow: hidden;
        border-top: 1px solid var(--border);
        transition: height var(--duration) var(--smoothstep);
    }

    .terminal.collapsed {
        height: 2.25rem;
    }

    button {
        position: absolute;
        top: 0.5rem;
        right: 1.5rem;
        padding: 0;
        border: none;
        background: transparent;
        color: var(--foreground);
        cursor: pointer;
    }

    button svg {
        display: block;
        width: 1.25rem;
        height: 1.25rem;
        transition: transform var(--duration) var(--smoothstep);
    }

    .collapsed button svg {
        transform: rotate(180deg);
    }
</style>