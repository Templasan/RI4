# 📦 Módulo de Gestão – Arquitetura Modular em JavaScript

Este repositório apresenta a aplicação de conceitos avançados de JavaScript, focando na **modularização (ES Modules)** e na **Programação Orientada a Objetos (POO)** para criar um sistema de gestão de clientes e empresas.

O código principal (`index.js` ou similar) importa as classes essenciais de um módulo (`RI4Modulo.js`) e as utiliza para construir a estrutura de dados de uma empresa real, associando múltiplos clientes, endereços e telefones de forma organizada.

-----

## 🎯 Sobre o Projeto: Modularidade e POO

O projeto tem como foco a demonstração de dois conceitos fundamentais no desenvolvimento moderno:

1.  **Modularização (`import/export`):** As classes de domínio (`Cliente`, `Empresa`, etc.) são definidas em um arquivo separado (`./modulo/RI4Modulo.js`) e importadas no *script* principal. Isso garante a separação de responsabilidades e facilita a manutenção do código.
2.  **Composição e Associação:** O script demonstra a criação de instâncias complexas, onde a `Empresa` associa objetos `Cliente`, e o `Cliente`, por sua vez, é composto por `Endereco` e associa múltiplos objetos `Telefone`.
3.  **Processamento de Dados:** Utiliza métodos de *array* (`forEach`) para iterar sobre listas de dados e realizar a associação em lote (ex: adicionando telefones aos clientes e clientes à empresa).

-----

## ✨ Estrutura de Domínio

O código principal orquestra a criação das seguintes entidades:

### 1\. Entidade Principal: `Empresa`

  * **Nome:** SolTech LTDA.
  * **Composição:** Possui um `Endereco` e gerencia listas de `Telefone` e `Cliente`.
  * **Funcionalidade Principal:** O método `detalhe()` deve ser responsável por exibir um relatório completo da empresa e de todos os seus clientes associados.

### 2\. Entidades Associadas

  * **Clientes:** Cinco instâncias criadas com nome, CPF e `Endereco` específico.
  * **Telefones:** Cada cliente e a empresa recebem múltiplos telefones, que são armazenados em coleções dentro de suas respectivas classes.

-----

## 💻 Tecnologias Utilizadas

  * **[JavaScript (ES6+)](https://developer.mozilla.org/):** Linguagem principal, utilizando a sintaxe `class` e funções *arrow*.
  * **[ES Modules (`import/export`)](https://www.google.com/search?q=%5Bhttps://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules%5D\(https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules\)):** Para estruturação modular do código.
  * **[Node.js](https://nodejs.org/):** Ambiente de execução.

-----

## 🔧 Pré-requisitos

Para executar o projeto, você precisará:

  - **Node.js** (versão que suporte ES Modules nativamente, 14+ recomendado).
  - Se o script for executado via Node.js, é necessário configurar o `package.json` com `"type": "module"` para habilitar a sintaxe `import`.

-----

## 🚀 Manual de Instalação e Execução

1.  **Clone o repositório**

    ```bash
    git clone https://github.com/seu-usuario/RI4.git
    cd RI4
    ```

2.  **Crie a Estrutura:** Certifique-se de que os arquivos de classes (`RI4Modulo.js`) estão no caminho correto (`./modulo/`).

3.  **Execute o Script Principal (Assumindo Node.js com suporte a ES Modules)**

    ```bash
    node index.js
    ```

    *(O método `empresa1.detalhe()` gerará a saída esperada no console, exibindo toda a estrutura de dados da empresa e de seus clientes.)*
