import { ReactNode, CSSProperties } from "react";

interface Props {
    open: boolean;
    children: ReactNode;
}

export default function Modal({ open, children }: Props) {
    if (!open) return null;

    return (
        <div style={styles.overlay}>
            <div style={styles.box}>{children}</div>
        </div>
    );
}

const styles: { overlay: CSSProperties; box: CSSProperties } = {
    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    box: {
        background: "#fff",
        padding: "20px",
        borderRadius: "10px"
    }
};
