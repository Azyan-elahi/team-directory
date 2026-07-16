// src/components/Section/Section.jsx
import "./Section.css";

function Section({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div className="content">{children}</div>
    </section>
  );
}

export default Section;