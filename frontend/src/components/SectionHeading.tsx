interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const SectionHeading = ({ eyebrow, title, subtitle, centered = true, light = false }: SectionHeadingProps) => {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 font-body text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-gold" : "text-gold"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-heading text-3xl font-bold md:text-4xl ${light ? "text-primary-foreground" : ""}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 mx-auto max-w-2xl font-body text-base leading-relaxed ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
