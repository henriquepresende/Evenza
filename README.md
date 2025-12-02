# Evenza

Escreva um ou dois parágrafos resumindo o objetivo do seu projeto.

## Integrantes

* João Prado Campos
* Pedro Henrique Nogueira Ferreira
* Luiz Fernando Cunha Maia
* Henrique Pereira Resende Rocha
* Davi Martins de Almeida

## Professores

* Eveline Alonso Veloso
* Juliana Amaral Baroni de Carvalho

## Instruções de utilização

Instruções de Utilização

Esta seção explica como instalar as dependências e executar o sistema assim que a primeira versão estiver disponível.

 1. Pré-requisitos

Antes de iniciar, certifique-se de ter instalados:

Backend (Spring Boot)

Java 17+

Maven 3.9+

MySQL (ou outro banco configurado no projeto)

IDE recomendada: IntelliJ IDEA ou VS Code

Frontend

Node.js 18+

NPM ou Yarn

Navegador atualizado

 2. Configuração do Backend
2.1. Clonar o repositório
git clone https://github.com/usuario/nome-do-projeto.git
cd nome-do-projeto/backend

2.2. Configurar o banco de dados

Crie um banco no MySQL (ou o usado no projeto):

CREATE DATABASE eventosdb;


Edite o arquivo application.properties ou application.yml com suas credenciais:

spring.datasource.url=jdbc:mysql://localhost:3306/eventosdb
spring.datasource.username=root
spring.datasource.password=senha

2.3. Instalar dependências do backend
mvn clean install

2.4. Executar a aplicação
mvn spring-boot:run


A API iniciará em:
 http://localhost:8080

 3. Configuração do Frontend
3.1. Acessar a pasta do front
cd ../frontend

3.2. Instalar dependências
npm install

3.3. Executar o projeto
npm start


O frontend abrirá em:
 http://localhost:3000

 4. Integração Front + Back

Certifique-se de que:

O backend está rodando em localhost:8080

O frontend consome a API usando a URL configurada, por exemplo:

const API_BASE_URL = "http://localhost:8080/api/v1";

 5. Testes (opcional)

Para executar os testes do backend:

mvn test


Para testes do front (caso configurado):

npm test

 6. Acessando o Sistema

Após executar frontend + backend:

Abra http://localhost:3000

Realize o login/cadastro

Utilize as funcionalidades disponíveis:

Criar e gerenciar eventos

Criar e comprar ingressos

Acessar chat ao vivo

Visualizar indicadores

Executar compra completa (carrinho → pagamento → download)

## Histórico de versões

v1.0 – Estrutura Inicial

Modelagem da solução, BPMN de Gestão de Usuários e Análise da Situação Atual.

Criação dos primeiros wireframes e protótipos no Figma (Login, Cadastro, Editar, Consultar, Excluir).

Documentação inicial das atividades do CRUD de Usuários.

v1.1 – Módulo de Usuários Completo

Implementação frontend e backend do CRUD de Usuário (Cadastrar, Consultar, Editar, Excluir, Login).

Planejamento e retrospectivas das primeiras sprints.

Correções e melhorias do BPMN e documentação.

v1.2 – Módulo de Eventos

Criação das telas e protótipos: Tela Inicial, Meus Eventos, Sumário Executivo, Criar Evento, Pesquisar Eventos, Detalhes do Evento.

Documentação das atividades relacionadas a Eventos (visualizar, criar, editar).

v1.3 – Módulo de Ingressos e Carrinho

BPMN de Compra/Venda de Ingressos.

Documentação das atividades: Criar/Editar/Excluir Ingresso, Selecionar, Confirmar Carrinho, Confirmar Dados, Pagar, Download.

Implementação das telas no frontend: Carrinho, Pagamento, Confirmar Dados, Meus Ingressos.

v1.4 – Integrações Back-End

CRUD completo de Eventos e Ingressos no backend.

Upload de banner de evento.

Integração front/back das funcionalidades principais (Eventos, Sumário, Pesquisa, Tela Inicial).

v1.5 – Fluxo Completo de Compra

Integração front/back de Selecionar Ingresso, Confirmar Dados, Pagamento e Download do Ingresso.

Atualização da Modelagem de Dados e melhorias gerais da aplicação.

v1.6 – Funcionalidades Avançadas

Chat ao Vivo (frontend + backend).

Eventos ao Vivo totalmente integrados.

Implementação dos Indicadores de Desempenho.

Revisão geral das funcionalidades e melhorias finais.

v1.7 – Entrega Final

Preenchimento das últimas seções da documentação (Interfaces e Conclusão).

Relatório final, vídeo do sistema e apresentação final.

Ajustes finais no sistema e fechamento das últimas issues.

