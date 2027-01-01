export class Layout { 
    /* for bidirectional swiping */
    private static readonly views = ["read", "split", "focus", "split"] as const;
    private index: number = $state(0);

    public get view() {
        return Layout.views[this.index];
    }

    public swipe() {
        this.index = (this.index + 1) % Layout.views.length;
    }
}