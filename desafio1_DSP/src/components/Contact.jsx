export default function Contact({ contact, onDelete, onToggleFavorite }) {
  const { id, PrimerNombre, Apellido, Telefono, favorito } = contact;

  return (
    <article className={`contact-card ${favorito ? "is-favorite" : ""}`}>
      <div className="contact-main">
        <h3 className="contact-name">
          {PrimerNombre} {Apellido} {favorito && <span className="badge">★ Favorito</span>}
        </h3>
        <p className="contact-phone">{Telefono}</p>
      </div>

      <div className="contact-actions">
        <button className="btn btn-secondary" onClick={() => onToggleFavorite(id)}>
          {favorito ? "Quitar favorito" : "Agregar favorito"}
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
