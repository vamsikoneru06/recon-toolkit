const express = require("express");
const dns = require("dns");
const router = express.Router();

router.post("/", (req, res) => {
  const { domain } = req.body;

  dns.lookup(domain, (err, address) => {
    if (err) return res.status(500).send(err);
    res.json({ ip: address });
  });
});

module.exports = router;