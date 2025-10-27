const express = require("express");
const router = express.Router();
const Produto = require("../models/produto");

router.get("/", async (req, res) => {
  const produtos = await Produto.findAll();
  res.render("listar", { produtos });
});

router.get("/novo", (req, res) => {
  res.render("novo");
});

router.post("/novo", async (req, res) => {
  const { descricao, quantidade, valor, data } = req.body;
  await Produto.create({ descricao, quantidade, valor, data });
  res.redirect("/produtos");
});

router.get("/deletar/:id", async (req, res) => {
  await Produto.destroy({ where: { id: req.params.id } });
  res.redirect("/produtos");
});

module.exports = router;