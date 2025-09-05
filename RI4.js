import { Cliente, Empresa, Telefone, Endereco } from './modulo/RI4Modulo.js';

// --- Empresa ---
const enderecoEmpresa = new Endereco("SP", "São Paulo", "Avenida Paulista", 1500);
const empresa1 = new Empresa("SolTech LTDA", "SolTech", "98.765.432/0001-21", enderecoEmpresa);

empresa1.adicionarTelefone(new Telefone(11, 912345678));
empresa1.adicionarTelefone(new Telefone(11, 987654321));

// --- Clientes ---
const clientes = [
    new Cliente(
        "Ana Beatriz Souza",
        "123.456.789-00",
        new Endereco("SP", "Santos", "Rua das Orquídeas", 101)
    ),
    new Cliente(
        "Carlos Eduardo Lima",
        "987.654.321-11",
        new Endereco("RJ", "Niterói", "Rua do Mar", 202)
    ),
    new Cliente(
        "Fernanda Ribeiro",
        "555.666.777-22",
        new Endereco("MG", "Belo Horizonte", "Avenida do Contorno", 303)
    ),
    new Cliente(
        "Rafael Martins",
        "111.222.333-33",
        new Endereco("RS", "Porto Alegre", "Rua das Acácias", 404)
    ),
    new Cliente(
        "Juliana Fernandes",
        "444.555.666-44",
        new Endereco("BA", "Salvador", "Rua do Comércio", 505)
    )
];

// --- Telefones dos clientes ---
const telefonesClientes = [
    [[13, 912233445], [13, 998877665]],
    [[21, 976543210], [21, 987654321]],
    [[31, 912345678], [31, 998877665]],
    [[51, 991122334], [51, 988776655]],
    [[71, 992233445], [71, 988877665]]
];

// Adicionando telefones e clientes à empresa
clientes.forEach((cliente, index) => {
    telefonesClientes[index].forEach(([ddd, numero]) => {
        cliente.adicionarTelefone(new Telefone(ddd, numero));
    });
    empresa1.adicionarCliente(cliente);
});

// --- Exibição ---
console.log(empresa1.detalhe());