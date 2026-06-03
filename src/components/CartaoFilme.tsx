import { Link } from 'react-router-dom';
import { Filme } from '../types/filme';
import { useFavoritos } from '../context/FavoritosContext';

interface Props { filme: Filme }

const POSTERS: Record<string, string> = {
  'The Matrix': '🟢',
  'Inception': '🌀',
  'Interstellar': '🌌',
  'The Dark Knight': '🦇',
  'Pulp Fiction': '💼',
};

export default function CartaoFilme({ filme }: Props) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const favorito = isFavorito(filme.id);
  const emoji = POSTERS[filme.titulo] ?? '🎬';

  return (
    <div className="card">
      <div className="card-poster">
        {emoji}
        <button
          className={`btn-favorito ${favorito ? 'ativo' : ''}`}
          onClick={() => toggleFavorito(filme.id)}
          title={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {favorito ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="card-body">
        <h3 className="card-title">{filme.titulo}</h3>
        <div className="card-meta">
          <span className="card-year">{filme.ano}</span>
          <span className="card-genre">{filme.genero}</span>
        </div>
        <Link to={`/filme/${filme.id}`} className="card-link">
          Ver detalhes →
        </Link>
      </div>
    </div>
  );
}
