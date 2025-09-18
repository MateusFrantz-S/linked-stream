import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/",
  method: "GET",
};

const req = http.request(options, (res) => {
  console.log("Conectado ao servidor.");

  // (4) Lista encadeada vazia
  const lista = new LinkedList();

  // (5) Guardar cada chunk na lista encadeada
  res.on("data", (chunk) => {
    const valor = chunk.toString().trim();
    lista.add(valor);
    console.log(`Dado recebido e salvo: ${valor}`);
  });

  res.on("end", () => {
    console.log("\nTransmissão finalizada.");

    // (10) Mostrar índices 3 e 20
    console.log("Índice 3:", lista.getAt(3));
    console.log("Índice 20:", lista.getAt(20));

    // (11) Mostrar tamanho da lista
    console.log("Tamanho da lista:", lista.getSize());

    // (12) Primeiro índice da cor "verde"
    console.log("Primeiro índice de 'verde':", lista.search("verde"));

    // (13) Último índice da cor "verde"
    console.log("Último índice de 'verde':", lista.searchLast("verde"));

    // (14) Remover o índice 2
    console.log("Removendo índice 2:", lista.removeAt(2));

    // (15) Remover último elemento (pop)
    console.log("Removendo último elemento (pop):", lista.pop());

    // (16) Mostrar lista como vetor
    console.log("Lista como array:", lista.toArray());
  });
});

req.on("error", (e) => {
  console.error(`Problema com a requisição: ${e.message}`);
});

req.end();
