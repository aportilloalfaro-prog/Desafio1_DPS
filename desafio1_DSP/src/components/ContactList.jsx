import Contact from "./Contact";

export default function ContactList({ contacts, onDelete, onToggleFavorite }) {
  if (!contacts.length) {
    return <p className="empty">No hay contactos aún. Agrega el primero ✨</p>;
  }

  return (
    <section className="list">
      {contacts.map((c) => (
        <Contact
          key={c.id}
          contact={c}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </section>
  );
}
