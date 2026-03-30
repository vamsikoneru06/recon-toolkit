const express = require("express");
const net = require("net");
const router = express.Router();

router.post("/", async (req, res) => {
  const { host } = req.body;
  const ports = [21, 22, 80, 443, 3306];
  let openPorts = [];

  ports.forEach(port => {
    const socket = new net.Socket();

    socket.setTimeout(1000);

    socket.on("connect", () => {
      openPorts.push(port);
      socket.destroy();
    });

    socket.on("timeout", () => socket.destroy());
    socket.on("error", () => socket.destroy());

    socket.connect(port, host);
  });

  setTimeout(() => {
    res.json({ openPorts });
  }, 2000);
});

module.exports = router;