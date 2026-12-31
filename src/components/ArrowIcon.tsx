function ArrowIcon({ direction = "up-right" }: { direction?: "up" | "up-right" }) {
    return direction === "up" ? (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
            <path d="M10 15V5m0 0L5.5 9.5M10 5l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
            <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default ArrowIcon;
