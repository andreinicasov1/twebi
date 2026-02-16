export default function AboutPage() {
  return (
    <div className="page">
      <div className="pageHead">
        <div>
          <h1>About</h1>
          <div className="muted">Descriere pentru raport</div>
        </div>
      </div>

      <div className="card">
        <h2>Scop</h2>
        <p className="muted">
          CodeArena este un prototip front-end (React + TypeScript) pentru o platformă de exerciții de programare.
          Aplicația conține pagini multiple, navigare (routing), componente reutilizabile și date simulate (mock),
          fiind baza pentru integrarea ulterioară cu un backend.
        </p>
        <h2>Funcționalități</h2>
        <ul className="muted">
          <li>Autentificare mock + roluri (admin/user) cu protecție de rute</li>
          <li>Listare probleme + filtre/căutare</li>
          <li>Problem detail cu editor UI și submit/run simulate</li>
          <li>Admin panel: adăugare/editare probleme (salvare în localStorage)</li>
          <li>Submissions history pentru utilizatorul curent</li>
        </ul>
      </div>
    </div>
  );
}
