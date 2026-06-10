import conexao from "../config/conexao.js";

const DificuldadeSchema = new conexao.Schema({
  nivel: String
});

const Dificuldade = conexao.model("Dificuldade", DificuldadeSchema);

export default Dificuldade;