import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');

        if (!response.ok) {
          throw new Error('Failed to fetch Pokémon');
        }

        const data = await response.json();

        const formattedPokemon = data.results.map((item) => {
          const parts = item.url.split('/').filter(Boolean);
          const id = parts[parts.length - 1];

          return {
            id,
            name: item.name,
          };
        });

        setPokemon(formattedPokemon);
      } catch (err) {
        setError('Could not load Pokémon.');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) return <p style={styles.message}>Loading Pokémon...</p>;
  if (error) return <p style={styles.message}>{error}</p>;

  return (
    <section style={styles.container}>
      <h1>Pokémon List</h1>

      <div style={styles.grid}>
        {pokemon.map((poke) => (
          <Link key={poke.id} to={`/pokemon/${poke.id}`} style={styles.card}>
            <h3 style={styles.name}>
              #{poke.id} {poke.name}
            </h3>
          </Link>
        ))}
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '16px',
    marginTop: '24px',
  },
  card: {
    padding: '20px',
    borderRadius: '12px',
    backgroundColor: '#f5f5f5',
    textDecoration: 'none',
    color: '#222',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
  },
  name: {
    margin: 0,
    textTransform: 'capitalize',
  },
};

export default PokemonList;
