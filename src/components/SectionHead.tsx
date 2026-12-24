import Reveal from "./Reveal";

/** Editorial section header: mono index + rule + huge grotesk title. */
export default function SectionHead({
  num,
  label,
  title,
  note,
}: {
  num: string;
  label: string;
  title: React.ReactNode;
  note?: string;
}) {
  return (
    <Reveal className="sec-head">
      <div className="sec-head-meta">
        <span className="sec-num">{num}</span>
        <span className="sec-rule" aria-hidden="true" />
        <span className="sec-label">{label}</span>
        {note && <span className="sec-note">{note}</span>}
      </div>
      <h2 className="sec-title">{title}</h2>
    </Reveal>
  );
}
