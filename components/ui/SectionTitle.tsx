type SectionTitleProps = {
  index: string;
  label: string;
  lead?: string;
  highlight: string;
  onColor?: boolean;
};

// One heading style for every section: a pixel-font label ("// 01 Work"),
// then the title with its key word highlighted.
// `onColor` is for sections with a coloured background (Contact).
const SectionTitle = ({ index, label, lead, highlight, onColor = false }: SectionTitleProps) => (
  <div className={`section-heading ${onColor ? "on-color" : ""}`.trim()}>
    <span className="section-label" aria-hidden="true">
      {`// ${index} ${label}`}
    </span>
    <h2 className="section-title-text">
      {lead && `${lead} `}
      <span>{highlight}</span>
    </h2>
  </div>
);

export default SectionTitle;
