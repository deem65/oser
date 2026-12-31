import CodeMirror from "codemirror";
import "codemirror/mode/clike/clike.js";

export class Editor {
    // make mutable later
    private readonly _initSource: string = "#include <iostream>\n\nint main() {\n    return 0;\n}";
    
    private instance: CodeMirror.Editor | null = null;
    private observer: ResizeObserver | null = null;
    
    public init(container: HTMLDivElement): void {
        if (this.instance) 
            return;

        this.instance = CodeMirror(container, {
            value: this.initSource,
            mode: "text/x-c++src",
            lineNumbers: false,
            indentUnit: 4,
            tabSize: 4
        });

        this.observer = new ResizeObserver(() => this.instance?.refresh());
        this.observer.observe(container);
    }

    public getSource(): string | undefined {
        return this.instance?.getValue();
    }

    public setSource(source: string): void {
        this.instance?.setValue(source);
    }

    public deinit = (): void => {
        this.observer?.disconnect();
        this.observer = null;

        this.instance?.getWrapperElement().remove();
        this.instance = null;
    };

    public get initSource(): string {
        return this._initSource;
    }
}