import { useState, type CSSProperties } from "react";

const BASE83 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~";

function decodeSolidBlurHash(hash: string) {
    if (hash.length !== 6 || hash.slice(0, 2) !== "00") return "#202020";
    const value = [...hash.slice(2)].reduce((total, char) => total * 83 + BASE83.indexOf(char), 0);
    return `#${((value >> 16) & 255).toString(16).padStart(2, "0")}${((value >> 8) & 255).toString(16).padStart(2, "0")}${(value & 255).toString(16).padStart(2, "0")}`;
}

function BlurHashImage({ src, alt, hash, className }: { src: string; alt: string; hash: string; className?: string }) {
    const [loaded, setLoaded] = useState(false);

    return (
        <span className={`blurhash-image ${className ?? ""}`} style={{ "--blurhash-color": decodeSolidBlurHash(hash) } as CSSProperties}>
            <img src={src} alt={alt} onLoad={() => setLoaded(true)} className={loaded ? "is-loaded" : ""} />
        </span>
    );
}

export default BlurHashImage;
