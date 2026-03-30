const express = require("express");
const whois = require("whois");
const router = express.Router();

router.post("/", (req, res) => {
  const { domain } = req.body;

  whois.lookup(domain, (err, data) => {
    if (err) return res.status(500).send(err);
    res.send(data);
  });
});

module.exports = router;