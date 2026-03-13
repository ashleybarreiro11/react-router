import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const PokemonDetail = () => {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPokemonDetail = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if (!response.ok) {
          throw new Error('Pokémon not found');
        }

        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        setError('Could not load Pokémon details.');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemonDetail();
  }, [id]);

  if (loading) return <p style={styles.message}>Loading details...</p>;
  if (error) return <p style={styles.message}>{error}</p>;

  return (
    <section style={styles.container}>
      <Link to="/pokemon" style={styles.back}>
        ← Back to list
      </Link>

      <div style={styles.card}>
        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          style={styles.image}
        />

        <h1 style={styles.title}>
          #{pokemon.id} {pokemon.name}
        </h1>

        <p>
          <strong>Height:</strong> {pokemon.height}
        </p>
        <p>
          <strong>Weight:</strong> {pokemon.weight}
        </p>

        <div>
          <strong>Types:</strong>
          <ul>
            {pokemon.types.map((typeItem) => (
              <li key={typeItem.type.name}>{typeItem.type.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

const styles = {
  container: {
    padding: '24px',
  },
  message: {
    padding: '24px',
    textAlign: 'center',
  },
  back: {
    display: 'inline-block',
    marginBottom: '20px',
    textDecoration: 'none',
    color: '#0000ff',
    fontWeight: 'bold',
  },
  card: {
    maxWidth: '420px',
    margin: '0 auto',
    padding: '24px',
    borderRadius: '16px',
    backgroundColor: '#f5f5f5',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  image: {
    width: '150px',
    height: '150px',
  },
  title: {
    textTransform: 'capitalize',
  },
};

export default PokemonDetail;
