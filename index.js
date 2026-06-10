import express from "express";
import Genero from './models/Dificuldade.js';
import Musica from './models/Prova.js';

const app = express();
const PORT = 3000;



// Configura o EJS como motor de views
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 
//Liberar acesso a pasta public
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(__dirname + '/public'))



app.get("/", (req, res) => {
  res.render("index");
});

//Rotas da dificuldade
app.get("/dificuldade/lst", async (req, res) => {
  const dificuldades = await Dificuldade.find()
  res.render("dificuldade/lst", {dificuldades});
});

app.get("/dificuldade/add",  (req, res) => {

  res.render("dificuldade/add");
});

app.post("/dificuldade/add", async (req, res) => {
  const nivel = req.body.nome;
  //grava no banco de dados(Mongo)
  await Dificuldade.create({nome});
  res.render("dificuldade/addok");
});

//Edição

app.get('/dificuldade/edt/:id', async (req, res) => {

const dificuldade = await Dificuldade.findById(req.params.id)

res.render("dificuldade/edt", {dificuldade})

})
app.post('/dificuldade/edt/:id', async (req, res) => {

const dificuldade = await Dificuldade.findByIdAndUpdate(req.params.id, req.body)

res.render("dificuldade/edtok")

})


//Rotas de prova

app.get("/prova/lst", async (req, res) => {
  const provas = await Prova.find()
  res.render("prova/lst", {provas});
});

//Excluir

app.get('/prova/del/:id', async (req, res) => {
   const prova = await Prova.findByIdAndDelete(req.params.id)
   res.redirect("/prova/lst")

})

app.get("/prova/add", (req, res) => {
  res.render("prova/add");
});

app.post("/prova/add", async (req, res) => {
  const {ano, questoes, acertos} = req.body;
  await Prova.create({ano, questoes, acertos})
  res.render("prova/addok");
});







app.get("/cadastro", (req, res) => {
  res.render("cadastro");
});

app.post("/cadastro", (req, res) => {
  res.render("cadastrook");
});

app.get("/detalhe", (req, res) => {
  res.render("detalhe");
});
app.get("/lista", (req, res) => {
  res.render("lista");
});


app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});