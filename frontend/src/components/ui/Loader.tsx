import { CSSProperties } from "react";

export default function Loader() {
    return (
        <div style={styles.loader}>
            Loading...
        </div>
    );
}

const styles: { loader: CSSProperties } = {
    loader: {
        textAlign: "center",
        padding: "20px",
        fontSize: "1.2rem",
    },
};
