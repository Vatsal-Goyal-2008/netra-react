
function App() {
  const roverStatus = 'Deployed';
  const battery = 75;
  const scanStatus = 'Completed';

  return (
    <main className="dashboard">
      <header>
        <h1 className="brand">NETRA</h1>
        <p className="subtitle">Campus Rover Control</p>
      </header>

      <div className="cards">
        <section className="card">
          <h2>Rover Deployment</h2>
          <p>Status: {roverStatus}</p>
        </section>

        <section className="card">
          <h2>Battery Monitor</h2>
          <p>Battery: {battery}%</p>
          <progress
            value={battery}
            max="100"
            aria-label="Battery level"
          />
        </section>

        <section className="card">
          <h2>Campus Scanner</h2>
          <p>Status: {scanStatus}</p>
        </section>
      </div>
    </main>
  );
}

export default App;
