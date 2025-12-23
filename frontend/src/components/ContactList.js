function ContactList({ contacts, loading }) {
  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Contacts</h2>
      {contacts.map((c, i) => (
        <div key={i} className="contact">
          <p><b>{c.name}</b></p>
          <p>{c.email}</p>
          <p>{c.phone}</p>
        </div>
      ))}
    </div>
  );
}

export default ContactList;
