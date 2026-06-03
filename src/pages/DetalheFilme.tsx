import { useNavigate, useParams } from 'react-router-dom';
import { FILMES } from '../data/filmes';

const POSTERS: Record<string, string> = {
  'The Matrix': '🟢',
  'Inception': '🌀',
  'Interstellar': '🌌',
  'The Dark Knight': '🦇',
  'Pulp Fiction': '💼',
};

export default function DetalheFilme() {
  const { id } = useParams();
  const navigate = useNavigate();

  const filme = FILMES.find(f => f.id === Number(id));

  if (!filme) return <p style={{ textAlign: 'center', marginTop: '4rem', color: '#b3b3b3' }}>Filme não encontrado.</p>;

  const emoji = POSTERS[filme.titulo] ?? '🎬';

  return (
    <div className="detalhe-container">
      <button className="btn-voltar" onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <div className="detalhe-card">
        <div className="detalhe-banner">{emoji}</div>
        <div className="detalhe-content">
          <h1 className="detalhe-title">{filme.titulo}</h1>
          <div className="detalhe-badges">
            <span className="badge badge-year">📅 {filme.ano}</span>
            <span className="badge badge-genre">{filme.genero}</span>
            <span className="badge badge-dur">⏱ {filme.duracao} min</span>
          </div>
          <p className="detalhe-sinopse-label">Sinopse</p>
          <p className="detalhe-sinopse">{filme.sinopse}</p>
        </div>
      </div>
    </div>
  );
}
