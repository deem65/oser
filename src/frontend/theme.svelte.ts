/* remember to rename later */
const accents = ["gold", "cyan", "blue"] as const;

type Accent = (typeof accents)[number];
type Mode = "dark" | "light";

export class Theme {
    private currentMode = $state<Mode>("dark");
    private colors = $state<Partial<Record<Accent, string>>>({});
    public readonly accents = accents;
    
    public init(): void {
        this.restoreMode();
        this.restoreColors();
    }

    public toggle(): void {
        if (this.currentMode === "dark")
            this.currentMode = "light";
        else 
            this.currentMode = "dark";

        this.applyMode();

        localStorage.setItem("oser:theme:mode", this.currentMode);
    }

    public get mode(): Mode {
        return this.currentMode;
    }
    
    public getColor(accent: Accent): string {
        return this.colors[accent] ?? "#000000";
    }

    public setColor(accent: Accent, color: string): void {
        this.applyColor(accent, color);
        localStorage.setItem(`oser:theme:${accent}`, color);
    }

    private restoreMode(): void {
        const mode = localStorage.getItem("oser:theme:mode");

        if (mode === "dark" || mode === "light")
            this.currentMode = mode;

        this.applyMode();
    }

    private restoreColors(): void {
        for (const accent of accents)
            this.applyColor(accent, this.loadColor(accent));
    }

    private loadColor(accent: Accent): string {
        const saved = localStorage.getItem(`oser:theme:${accent}`);

        if (saved !== null)
            return saved;

        return getComputedStyle(document.documentElement)
            .getPropertyValue(`--${accent}`).trim();
    }
    
    private applyColor(accent: Accent, color: string): void {
        this.colors[accent] = color;
        document.documentElement.style.setProperty(`--${accent}`, color);
    }

    private applyMode(): void {
        document.documentElement.dataset.theme = this.currentMode;
    }
}