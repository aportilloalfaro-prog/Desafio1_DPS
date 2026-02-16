import { useMemo, useState } from "react";
import initialContacts from "./data/contacts.json";
import ContactList from "./components/ContactList";
import "./App.css";

export default function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [form, setForm] = useState({ PrimerNombre: "", Apellido: "", Telefono: "" });
  const [error, setError] = useState("");

  const sortedContacts = useMemo(() => {
    const copy = [...contacts];
    copy.sort((a, b) => {
      if (a.favorito !== b.favorito) return a.favorito ? -1 : 1;
      const last = a.Apellido.localeCompare(b.Apellido);
      if (last !== 0) return last;
      return a.PrimerNombre.localeCompare(b.PrimerNombre);
    });
    return copy;
  }, [contacts]);

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function normalizePhone(raw) {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 4) return digits;
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }

  function addContact(e) {
    e.preventDefault();
    setError("");

    const PrimerNombre = form.PrimerNombre.trim();
    const Apellido = form.Apellido.trim();
    const Telefono = normalizePhone(form.Telefono);

    if (!PrimerNombre || !Apellido || Telefono.length !== 9) {
      setError("Completa nombre, apellido y teléfono (formato ####-####).");
      return;
    }

    const newContact = {
      id: crypto.randomUUID(),
      PrimerNombre,
      Apellido,
      Telefono,
      favorito: false,
    };

    setContacts((prev) => [newContact, ...prev]);
    setForm({ PrimerNombre: "", Apellido: "", Telefono: "" });
  }

  function deleteContact(id) {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  }

  function toggleFavorite(id) {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, favorito: !c.favorito } : c))
    );
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Agenda de Contactos</h1>
      </header>

      <section className="panel">
        <h2>Agregar contacto</h2>
        <form className="form" onSubmit={addContact}>
          <div className="row">
            <label>
              Nombre
              <input name="PrimerNombre" value={form.PrimerNombre} onChange={onChange} />
            </label>
            <label>
              Apellido
              <input name="Apellido" value={form.Apellido} onChange={onChange} />
            </label>
          </div>

          <label>
            Teléfono
            <input
              name="Telefono"
              value={form.Telefono}
              onChange={(e) => onChange({ target: { name: "Telefono", value: normalizePhone(e.target.value) } })}
              placeholder="####-####"
            />
          </label>

          {error && <p className="error">{error}</p>}

          <button className="btn btn-primary" type="submit">
            Guardar contacto
          </button>
        </form>
      </section>

      <section className="panel">
        <h2>Contactos</h2>
        <ContactList
          contacts={sortedContacts}
          onDelete={deleteContact}
          onToggleFavorite={toggleFavorite}
        />
      </section>
      
    </main>
  );
}
