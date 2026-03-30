const express = require("express");
const dns = require("dns").promises;
const whois = require("whois");
const axios = require("axios");
const net = require("net");

const router = express.Router();

// Helper: WHOIS Promise
function whoisLookup(domain) {
  return new Promise((resolve, reject) => {
    whois.lookup(domain, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });
}

// Helper: Port Scan
function scanPort(host, port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();

    socket.setTimeout(1000);

    socket.on("connect", () => {
      socket.destroy();
      resolve(port);
    });

    socket.on("timeout", () => {
      socket.destroy();
      resolve(null);
    });

    socket.on("error", () => {
      socket.destroy();
      resolve(null);
    });

    socket.connect(port, host);
  });
}

router.post("/", async (req, res) => {
  const { domain } = req.body;

  try {
    // DNS lookup
    const { address } = await dns.lookup(domain);

    // Run everything in parallel
    const [whoisData, ipInfo, openPorts] = await Promise.all([
      whoisLookup(domain),
      axios.get(`http://ip-api.com/json/${address}`),
      Promise.all([21, 22, 80, 443, 3306].map(p => scanPort(domain, p)))
    ]);

    res.json({
      ip: address,
      whois: whoisData,
      ipInfo: ipInfo.data,
      ports: openPorts.filter(Boolean)
    });

  } catch (err) {
    res.status(500).json({ error: "Scan failed" });
  }
});

module.exports = router;