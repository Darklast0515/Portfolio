type GradientCardProps = {
    children: React.ReactNode;
    gradient?: string;
    style?: React.CSSProperties;
    className?: string;
};

export default function GradientCard({
    children,
    style,
    className
}: GradientCardProps) {
    return (
        <div
            className={`backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl rounded-3xl transition-all duration-300 hover:bg-white/8 hover:border-white/15 ${className || ""}`}
            style={{
                padding: "2rem",
                color: "#fff",
                ...style
            }}
        >
            {children}
        </div>
    );
}