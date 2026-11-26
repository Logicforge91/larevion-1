export default function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      <span className="ambient-field__orb ambient-field__orb--red" />
      <span className="ambient-field__orb ambient-field__orb--slate" />
      <span className="ambient-field__beam" />
    </div>
  );
}
