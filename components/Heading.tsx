interface HeadingProps {
    title: string;
    subtitle?: string;
}

const Heading = ({ title, subtitle }: HeadingProps) => {
    return (
        <h2 className="text-4xl font-bold text-center text-text">
            <div>{title}</div>
            {subtitle && (
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-text/60">
                    {subtitle}
                </span>
            )}
        </h2>
    );
};

export default Heading;
