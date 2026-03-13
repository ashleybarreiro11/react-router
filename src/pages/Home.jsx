import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <section style={styles.container}>
      <h1>Welcome to the Pokédex</h1>
      <p>Explore the first 20 Pokémon and view their details.</p>

      <button style={styles.button} onClick={() => navigate('/pokemon')}>
        View Pokémon
      </button>
    </section>
  );
};

const styles = {
  container: {
    textAlign: 'center',
    padding: '40px 20px',
  },
  button: {
    marginTop: '20px',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '8px',
    backgroundColor: '#0000ff',
    color: 'white',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default Home;
