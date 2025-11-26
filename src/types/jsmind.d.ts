declare module 'jsmind' {
    interface JsMindOptions {
        container: HTMLElement | string;
        editable?: boolean;
        mode?: string;
        view?: {
            line_width?: number;
            line_color?: string;
        };
        draggable?: boolean; // Add draggable option
    }

    interface MindNode {
        id: string;
        topic: string;
        isroot?: boolean;
        parentid?: string;
        'background-color'?: string;
    }

    interface MindData {
        meta: {
            name: string;
            author: string;
            version: string;
        };
        format: string;
        data: MindNode[];
    }

    class jsMind {
        constructor(options: JsMindOptions);
        show(mind: MindData): void;
        set_editable(editable: boolean): void;
        get_data(): MindData;
        get_node(nodeid: string): MindNode | null;
        add_node(parentid: string, nodeid: string, topic: string, data?: object): void;
        remove_node(nodeid: string): void;
        begin_edit(node: MindNode): void;
        view: {
            getZoom(): number;
            setZoom(zoom: number): void;
        };
        add_event_listener(listener: (type: string, data: any) => void): void;
    }

    const jsMind: {
        default: typeof jsMind;
    };
    export default jsMind;
}

