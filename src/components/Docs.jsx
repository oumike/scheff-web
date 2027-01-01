export default function Docs({ steps, note }) {
  return (
    <section id="setup" className="band">
      <div className="container">
        <h2>First-time setup</h2>
        <ol className="steps" role="list">
          {steps.map(([title, body], i) => (
            <li key={title}>
              <span className="step-n">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
        {note && <p className="measure steps-note">{note}</p>}
      </div>
    </section>
  )
}
