import conexao from "../config/conexao.js";

const ProvaSchema = new conexao.Schema({
  ano: Number,
  questoes: Number,
  acertos: Number,
});

const Prova = conexao.model("Prova", ProvaSchema);

export default Prova;