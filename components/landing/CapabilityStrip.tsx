const capabilities = [
  "Skill-based matching",
  "Live video and chat",
  "Scheduled sessions",
  "Session analytics",
];

export default function CapabilityStrip() {
  return (
    <section
      aria-label="MentorMatch capabilities"
      className="border-y border-mm-divider bg-mm-section"
    >
      <ul className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-7 gap-y-3 px-5 py-5 text-center text-sm text-mm-body sm:px-7 lg:gap-x-12 lg:px-8">
        {capabilities.map((capability) => (
          <li key={capability}>{capability}</li>
        ))}
      </ul>
    </section>
  );
}
