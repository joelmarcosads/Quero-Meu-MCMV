/**
 * Mapa de área de atendimento — Grande Niterói e Leste Fluminense
 * Centro aproximado da região atendida (-22.8268, -43.0537)
 */
export default function MapaItaborai() {
  return (
    <section
      aria-label="Área de atendimento do corretor Joel Marcos — São Gonçalo, Niterói, Maricá e Itaboraí"
      style={{ width: '100%', background: '#f1f5f9', padding: '3rem 1rem' }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2
          style={{
            textAlign: 'center',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#1e293b',
            marginBottom: '0.5rem',
          }}
        >
          Área de atendimento
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#475569',
            marginBottom: '0.5rem',
            fontSize: '0.95rem',
          }}
        >
          Joel Marcos atende presencialmente e pelo WhatsApp em toda a Grande Niterói e Leste Fluminense
        </p>
        <p
          style={{
            textAlign: 'center',
            color: '#0056b3',
            fontWeight: 600,
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
          }}
        >
          📍 São Gonçalo · Niterói · Maricá · Itaboraí e região
        </p>
        <div
          style={{
            borderRadius: '0.75rem',
            overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
          }}
        >
          {/* Mapa centralizado na Grande Niterói — zoom 11 abrange as 4 cidades */}
          <iframe
            title="Área de atendimento Joel Marcos — Minha Casa Minha Vida São Gonçalo, Niterói, Maricá e Itaboraí"
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d94040!2d-43.0537!3d-22.8268!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1spt-BR!2sbr!4v1700000000001"
            width="100%"
            height="380"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
