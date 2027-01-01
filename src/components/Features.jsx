export default function Features({ features }) {
  return (
    <section id="features">
      <div className="container">
        <h2>Features</h2>
        <div className="feature-grid">
          {features.map(([title, body]) => (
            <div className="feature" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
