type SectionHeadingProps = {
  title: string;
  description: string;
  id?: string;
};

export default function SectionHeading({
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <h2
        id={id}
        className="text-3xl font-semibold tracking-tight text-mm-ink sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-3 max-w-[65ch] text-base leading-7 text-mm-muted">
        {description}
      </p>
    </div>
  );
}
