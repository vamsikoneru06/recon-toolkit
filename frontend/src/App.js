import React, { useState } from "react";
import axios from "axios";
import { ReactTyped } from "react-typed";
import Particles from "react-tsparticles";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { FaSearch, FaNetworkWired } from "react-icons/fa";
import MatrixRain from "./MatrixRain";
import Terminal from "./components/terminal";

const geoUrl =
  "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

function App() {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const scan = async () => {
    if (!domain) return alert("Enter a domain");

    setLoading(true);
    setProgress(10);

    try {
      const res = await axios.post("http://localhost:5000/scan", {
        domain
      });

      setProgress(80);
      setResult(res.data);
      setProgress(100);
    } catch (err) {
      alert("Scan failed");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <MatrixRain />

      <Particles
        options={{
          particles: {
            number: { value: 40 },
            size: { value: 2 },
            move: { speed: 1 },
            color: { value: "#00ffcc" }
          }
        }}
      />

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2>⚡ CYBER</h2>
        <p style={styles.active}><FaSearch /> Recon</p>
        <p><FaNetworkWired /> Network</p>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        <h1 style={styles.title}>
          <ReactTyped
            strings={["Recon Toolkit", "Cyber Scanner", "Initializing..."]}
            typeSpeed={50}
            loop
          />
        </h1>

        {/* INPUT */}
        <div style={styles.inputBox}>
          <input
            style={styles.input}
            placeholder="Enter domain..."
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
          <button style={styles.button} onClick={scan}>
            SCAN
          </button>
        </div>

        {/* PROGRESS */}
        {loading && (
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }} />
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <>
            <div style={styles.grid}>
              <Card title="🌐 IP" data={result.ip} />
              <Card title="🔓 Ports" data={result.ports.join(", ")} />
              <Card title="📄 WHOIS" data={result.whois.substring(0, 300)} />

              <div style={styles.card}>
                <h3>🌍 Location</h3>
                <ComposableMap>
                  <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                      geographies.map((geo) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill="#111"
                          stroke="#00ffcc"
                        />
                      ))
                    }
                  </Geographies>
                  <Marker coordinates={[result.ipInfo.lon, result.ipInfo.lat]}>
                    <circle r={5} fill="#00ffcc" />
                  </Marker>
                </ComposableMap>
              </div>
            </div>

            <Terminal result={result} />
          </>
        )}
      </div>
    </div>
  );
}

const Card = ({ title, data }) => (
  <div style={styles.card}>
    <h3>{title}</h3>
    <p>{data}</p>
  </div>
);

const styles = {
  container: {
    display: "flex",
    background: "black",
    color: "#00ffcc",
    minHeight: "100vh",
    fontFamily: "monospace"
  },
  sidebar: {
    width: "200px",
    background: "#050505",
    padding: "20px",
    borderRight: "1px solid #00ffcc"
  },
  active: {
    fontWeight: "bold"
  },
  main: {
    flex: 1,
    padding: "30px",
    zIndex: 1
  },
  title: {
    textShadow: "0 0 20px #00ffcc"
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginTop: "20px"
  },
  input: {
    padding: "10px",
    width: "300px",
    background: "#111",
    border: "1px solid #00ffcc",
    color: "#00ffcc"
  },
  button: {
    background: "#00ffcc",
    border: "none",
    padding: "10px",
    cursor: "pointer"
  },
  progressBar: {
    width: "100%",
    height: "10px",
    background: "#111",
    marginTop: "20px"
  },
  progressFill: {
    height: "100%",
    background: "#00ffcc",
    transition: "0.3s"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px"
  },
  card: {
    background: "#050505",
    padding: "20px",
    border: "1px solid #00ffcc",
    boxShadow: "0 0 20px rgba(0,255,204,0.3)"
  }
};

export default App;