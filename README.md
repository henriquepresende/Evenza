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

#  Instruções de Utilização

1. Pré-requisitos

Antes de iniciar, certifique-se de ter instalado:

Backend (Spring Boot)

Java 21+

Maven 3.9+

MySQL (ou outro banco configurado no projeto)

IDE recomendada: IntelliJ IDEA ou VS Code

Frontend

Extensão Live Server no VS Code

Navegador atualizado

 2. Configuração do Backend
2.1. Clonar o repositório
git clone https://github.com/usuario/nome-do-projeto.git
cd nome-do-projeto/backend

2.2. Configurar o banco de dados

Crie o arquivo application.properties dentro de src/main/resources/ e configure conforme seu ambiente local:

spring.application.name=app

# --- JPA / Hibernate ---
spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect

# Mostrar SQL no console
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.highlight_sql=true
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.orm.jdbc.bind=INFO

# --- DataSource  ---
spring.datasource.url=jdbc:mysql://${MYSQL_HOST:localhost}:3306/evenza?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=121423
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# Scripts SQL (schema.sql / data.sql)
spring.sql.init.mode=never
spring.jpa.defer-datasource-initialization=true

# Token de segurança da API
api.security.token.secret=my-secret-key

2.3. Instalar dependências
mvn clean install

2.4. Executar o backend
mvn spring-boot:run


Ou clique no botão Run da sua IDE.

A API estará disponível em:
 http://localhost:8080

 3. Configuração do Frontend
3.1. Abrir o projeto

Abra a pasta raiz do projeto no VS Code.

3.2. Executar o frontend

Abra o arquivo index.html e inicie com a extensão Live Server.

O frontend irá abrir em:
 http://127.0.0.1:5501/

 4. Tudo pronto!

Agora você pode utilizar a aplicação normalmente:

Criar um usuário

Visualizar eventos

Comprar ingressos

Como o projeto é local, ao iniciar a aplicação pela primeira vez nenhum evento estará cadastrado, mas você pode criar novos diretamente pela interface.
## Histórico de versões

---

# 📊 Histórico de Versões

## v1.0 – Estrutura Inicial
- **Modelagem da solução**, BPMN de Gestão de Usuários e Análise da Situação Atual
- **Criação dos primeiros wireframes e protótipos** no Figma (Login, Cadastro, Editar, Consultar, Excluir)
- **Documentação inicial** das atividades do CRUD de Usuários

---

## v1.1 – Módulo de Usuários Completo
- **Implementação frontend e backend** do CRUD de Usuário (Cadastrar, Consultar, Editar, Excluir, Login)
- **Planejamento e retrospectivas** das primeiras sprints
- **Correções e melhorias** do BPMN e documentação

---

## v1.2 – Módulo de Eventos
- **Criação das telas e protótipos:**
  - Tela Inicial
  - Meus Eventos
  - Sumário Executivo
  - Criar Evento
  - Pesquisar Eventos
  - Detalhes do Evento
- **Documentação** das atividades relacionadas a Eventos (visualizar, criar, editar)

---

## v1.3 – Módulo de Ingressos e Carrinho
- **BPMN** de Compra/Venda de Ingressos
- **Documentação das atividades:**
  - Criar/Editar/Excluir Ingresso
  - Selecionar
  - Confirmar Carrinho
  - Confirmar Dados
  - Pagar
  - Download
- **Implementação das telas no frontend:**
  - Carrinho
  - Pagamento
  - Confirmar Dados
  - Meus Ingressos

---

## v1.4 – Integrações Back-End
- **CRUD completo** de Eventos e Ingressos no backend
- **Upload de banner** de evento
- **Integração front/back** das funcionalidades principais (Eventos, Sumário, Pesquisa, Tela Inicial)

---

## v1.5 – Fluxo Completo de Compra
- **Integração front/back** de:
  - Selecionar Ingresso
  - Confirmar Dados
  - Pagamento
  - Download do Ingresso
- **Atualização da Modelagem de Dados** e melhorias gerais da aplicação

---

## v1.6 – Funcionalidades Avançadas
- **Chat ao Vivo** (frontend + backend)
- **Eventos ao Vivo** totalmente integrados
- **Implementação** dos Indicadores de Desempenho
- **Revisão geral** das funcionalidades e melhorias finais

---

## v1.7 – Entrega Final
- **Preenchimento** das últimas seções da documentação (Interfaces e Conclusão)
- **Relatório final**, vídeo do sistema e apresentação final
- **Ajustes finais** no sistema e fechamento das últimas issues
