// Cliente, Empresa, Telefone, Endereco

class Cliente {
    #cpf;
    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }

    get cpf() {
        return this.#cpf;
    }

    get nomeMaiusculo() {
        return this.nome.toUpperCase();
    }

    get nomeMinusculo() {
        return this.nome.toLowerCase();
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }
}

class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
}

class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
}

class Empresa {
    #cnpj;
    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }

    get cnpj() {
        return this.#cnpj;
    }

    adicionarCliente(cliente) {
        this.clientes.add(cliente);
    }

    adicionarTelefone(telefone) {
        this.telefones.add(telefone);
    }

    detalhe() {
        let output = `Razão Social: ${this.razaoSocial}\n`;
        output += `Nome fantasia: ${this.nomeFantasia}\n`;
        output += '-----------------\n';

        for (const cliente of this.clientes) {
            output += `Nome: ${cliente.nome.toUpperCase()}\n`;
            output += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;

            for (const tel of cliente.telefones) {
                output += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            }

            output += '-----------------\n';
        }

        return output;
    }
}

export { Cliente, Empresa, Endereco, Telefone };