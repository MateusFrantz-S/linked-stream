import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

/*
7) data agora é uma lista encadeada
*/
const data = new LinkedList();

data.add("verde");
data.add("azul");
data.add("amarelo");
data.add("branco");
data.add("preto");
data.add("roxo");
data.add("verde");
data.add("vermelho");

const server = http.createServer(async (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
    "Transfer-Encoding": "chunked",
  });

  /*
  9) Enviar cores com pausa de 2 segundos
  */
  for (const color of data.toArray()) {
    res.write(color + "\n"); // envia cada cor
    await delay(2); // espera 2 segundos
  }

  res.end();
  console.log("Transmissão concluída pelo servidor.");
  server.close();
});

async function delay(seconds) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

server.listen(3000, () => {
  console.log("Servidor rodando na porta 3000.");
  console.log("Acesse http://localhost:3000 com o cliente.");
});
