const express = require("express");
const cors = require("cors");

const dnsRoute = require("./routes/dns");
const whoisRoute = require("./routes/whois");
const ipRoute = require("./routes/ip");
const portsRoute = require("./routes/ports");
const scanRoute = require("./routes/scan");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/dns", dnsRoute);
app.use("/whois", whoisRoute);
app.use("/ip", ipRoute);
app.use("/ports", portsRoute);
app.use("/scan", scanRoute);
// Health check
app.get("/", (req, res) => {
  res.send("Recon Backend Running 🚀");
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(5000, () =>
  console.log("⚡ Server running on http://localhost:5000")
);