# Evenza

O projeto Evenza consiste no desenvolvimento de uma plataforma completa de gerenciamento e venda de ingressos para eventos. O objetivo central é criar uma solução que atenda tanto aos organizadores de eventos (permitindo a criação, edição e gestão completa de seus eventos e ingressos) quanto aos usuários finais (oferecendo uma experiência fluida de busca, compra, gestão de carrinho e download de ingressos).

A arquitetura do Evenza é baseada em uma aplicação moderna com Backend em Spring Boot (Java) e Frontend em HTML/CSS/JavaScript, integrando funcionalidades críticas como o CRUD de Usuários, a gestão detalhada de Eventos e Ingressos, um fluxo de compra seguro com carrinho e simulação de pagamento, além de recursos avançados como Chat ao Vivo e Eventos ao Vivo. O desenvolvimento seguiu um ciclo incremental (v1.0 a v1.7), focando em entregar um sistema robusto, desde a modelagem inicial com BPMN e protótipos no Figma, até a implementação completa e integrada das funcionalidades de e-commerce e comunicação.


**João Prado Campos, joaopradocampos@gmail.com**

**Henrique Pereira Resende, ricky1305prr@gmail.com**

**Luiz Fernando Cunha Maia, lf.cunhamaia@gmail.com**

**Davi Martins de Almeida, davimartins0227@gmail.com**

**Pedro Henrique Nogueira Ferreira, nogueirapedro651@gmail.com**

---

## Instruções de Utilização
Pra essa parte as etapas são,
Precisa de MySQL, Vscode e Intellij (ou executar na linha de comando) baixados
Alterar o application.properties com seu usuario e login do mysql
Rodar o frontend pelo liversever do vscode e o backend pelo intellij.

---

Professores:

**Eveline Alonso Veloso**

**Juliana Amaral Baroni de Carvalho**

---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas – Pontifícia Universidade Católica de Minas Gerais (PUC MINAS), Belo Horizonte – MG – Brasil_

---

O projeto Evenza é uma plataforma completa desenvolvida para o gerenciamento e venda de ingressos para eventos, visando atender tanto organizadores quanto usuários finais. Sua arquitetura é baseada em um Backend com Spring Boot (Java) e MySQL, e um Frontend web interativo.

O principal objetivo é oferecer um ciclo de vida de eventos robusto, incluindo a criação e gestão de eventos e ingressos pelos organizadores (CRUD) e uma experiência de compra fluida para os usuários, com funcionalidades de carrinho, pagamento e download de ingressos. O sistema também incorpora recursos avançados, como Chat ao Vivo e Eventos ao Vivo. O desenvolvimento seguiu fases incrementais, focando desde a modelagem inicial com BPMN até a integração total front/back, resultando em uma aplicação funcional e completa para o mercado de eventos.
---


## 1. Introdução

_Nosso sistema será chamado Evenza e será uma aplicação web de compra e venda de ingressos digitais para os mais diversos tipos de eventos. Desde cursos e palestras, a peças de teatro e festas._

### 1.1 Contextualização

Nos últimos anos, a transformação digital impactou fortemente o setor de entretenimento e eventos. Somente no Brasil, o cenário de crescimento é particularmente notável. A Associação Brasileira de Promotores de Eventos (Abrape) projeta que o consumo no setor alcance R$141,1 bilhões em 2025, representando um aumento de 8,4% em relação ao ano anterior[1]. Nesse cenário grandes empresas dominam esse mercado, nomes como TicketMaster e Eventim alcançaram US$37,68 bilhões[3] e £6,91 bilhões[5] em valor de mercado, respectivamente, além delas a empresa brasileira Sympla que não é uma empresa de capital aberto declara já ter vendido mais de 100 milhões de ingressos [4]..

### 1.2 Problema

Após pesquisa e análise das páginas do site Reclame Aqui [6] referentes às principais empresas do ramo abordadas acima, nossa equipe constatou um padrão de problemas presentes nessas plataformas. Algumas das reclamações mais frequentes dos usuários são: Falta de transparência sobre taxas cobradas sobre o valor dos ingressos, dificuldades na comunicação com a organização dos eventos, dificuldade de compra em eventos mais disputados, além de casos mais graves como golpes incluindo vendas de ingressos em sites que imitam os sites oficiais.
 Alguns casos foram parar na justiça, como quando o PROCON-SP notificou a Eventim, questionando a cobrança de uma nova e supostamente abusiva “taxa de processamento” [7].

### 1.3 Objetivo geral

_Criar um sistema digital para compra de ingressos, além de gestão e avaliação de eventos que facilite a experiência do usuário e auxilie os organizadores na administração dos eventos._

#### 1.3.1 Objetivos específicos

_Cadastro de usuário: Permitir que o usuário crie e gerencie sua conta de forma simples e segura.

Cadastro/gestão de eventos: Disponibilizar ferramentas para organizadores cadastrarem e administrarem seus eventos.

Compra de ingresso: Oferecer um processo rápido, prático e confiável para aquisição de ingressos.

Avaliação ao vivo: Integrar feedback em tempo real para medir a satisfação do público durante os eventos._

### 1.4 Justificativas

_A justificativa para o desenvolvimento do Evenza baseia-se na necessidade de oferecer uma solução mais personalizada e eficiente para o setor de eventos, que se encontra em constante crescimento e demanda ferramentas digitais capazes de melhorar a experiência do usuário e otimizar a gestão dos organizadores. Apesar da forte presença de grandes empresas no mercado, ainda existe espaço para novas ideias que promovam inovação, ampliem a competitividade e, consequentemente, elevem a qualidade do produto final entregue aos clientes._

## 2. Participantes do processo

- **Usuário Cliente:**
  - **Idade média:** 18 a 45 anos  
  - **Interesse:** shows, festas, palestras, peças de teatro, etc.  
  - **Necessário:** conhecimento básico de smartphone  
  - **Papel no sistema:** pesquisar, selecionar, comprar, avaliar eventos e usar QR Code para pagamentos.
 
- **Usuário Organizador:**
  - **Idade média:** 25 a 50 anos  
  - **Características:** produtores culturais, empresas, palestrantes e grupos independentes. Geralmente com nível superior ou técnico, focados em otimizar a gestão de seus eventos.  
  - **Papel no sistema:** cadastrar eventos, gerenciar ingressos, acompanhar métricas de vendas, responder a avaliações e divulgar seus eventos.  

## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

Nos sistemas atuais de venda de ingressos digitais como Eventim [8], Sympla [9] e TicketMaster [10] (previamente citados), o cadastro de usuário é realizado por meio de formulários online, geralmente integrados a autenticações por e-mail, redes sociais ou aplicativos móveis. O cadastro e gestão de eventos é oferecido a organizadores por meio de painéis administrativos, onde podem inserir informações, definir lotes de ingressos e acompanhar relatórios de vendas em tempo real. A compra de ingressos ocorre em ambiente semelhante a plataformas de e-commerce, permitindo pagamento via cartão, Pix ou boleto, com entrega do ingresso digital por QR Code ou e-mail. Já a avaliação dos eventos costuma ocorrer de forma posterior, por meio de pesquisas enviadas por e-mail ou comentários em redes sociais, sem integração em tempo real durante a realização do evento.

### 3.2. Descrição geral da proposta de solução

O Evenza se propõe a tornar mais interativa e viva a experiência do nosso usuário, a partir de quatro processos pré definidos: Cadastro de Usuários, Cadastro de Eventos, Compra e venda de ingressos e Avaliação ao Vivo. O cadastro de usuário seguirá o padrão da industria com formulário exigindo dados básicos para identificação como: nome, sobrenome, email, telefone, senha, cpf, data de nascimento. Para o cadastro de eventos, todos o usuários já cadastrados poderam criar seu evento acessando o menu de organizador, também será exigidos dados para criar o evento e após sua criação o usuário poderá vizualizar estatísticas como ingressos vendidos e vizualizações à pagina. A compra e venda de ingressos acontecerá de forma eficiente, com o sistema solicitando os dados que serão impressos no ingresso, além da forma de pagamento, e por fim dando criando um arquivo PDF para o usuário fazer download. Por fim, o nosso sistema oferecerá ao usuário a possibilidade de avaliar o evento a partir do momento que esse se inicia, assim mostrando para outros usuários como o evento está até aquele momento.

### 3.3. Modelagem dos processos

[PROCESSO 1 - Gestão de Usuário](processoGestaoDeUsuario.md "Detalhamento do Processo 1.")

[PROCESSO 2 - Gestão de Eventos](processoGestaoDeEventos.md "Detalhamento do Processo 2.")

[PROCESSO 3 - Compra/Venda Ingresso](processoCompraVendaIngresso.md "Detalhamento do Processo 3.")

[PROCESSO 4 - Avaliação Ao Vivo](processoAvaliacaoAoVivo.md "Detalhamento do Processo 4.")

## 4. Projeto da solução

_O documento a seguir apresenta o detalhamento do projeto da solução. São apresentadas duas seções que descrevem, respectivamente: modelo relacional e tecnologias._

[Projeto da solução](solution-design.md "Detalhamento do projeto da solução: modelo relacional e tecnologias.")


## 5. Indicadores de desempenho

_O documento a seguir apresenta os indicadores de desempenho dos processos._

[Indicadores de desempenho dos processos](performance-indicators.md)


## 6. Interface do sistema

_A sessão a seguir apresenta a descrição do produto de software desenvolvido._ 

[Documentação da interface do sistema](interface.md)

## 7. Conclusão

O presente trabalho alcançou plenamente o Objetivo Geral de criar o Evenza, um sistema digital robusto para a compra, venda, gestão e avaliação de ingressos para eventos. Através da implementação de funcionalidades chave Cadastro e Gestão de Usuários, Cadastro e Gestão de Eventos, Compra Eficiente de Ingressos e o diferencial da Avaliação ao Vivo  o projeto demonstrou a viabilidade de oferecer uma alternativa no mercado de eventos digitais, focada em resolver as dores identificadas pelos usuários nas plataformas existentes.

7.1 Sugestões de Novas Linhas de Estudo

Com base na arquitetura e nas funcionalidades desenvolvidas no Evenza, sugere-se as seguintes linhas de estudo para expandir e aprimorar o sistema:

Prevenção a Fraudes com Inteligência Artificial (IA): Desenvolver um módulo de machine learning capaz de analisar padrões de compra e revenda (como IP, volume e frequência de transações) para detectar e prevenir a atuação de cambistas e a venda de ingressos falsos, um problema grave e recorrente no setor.

Integração com Internet das Coisas (IoT) para Acesso Físico: Explorar a integração do QR Code do ingresso digital com dispositivos de controle de acesso físico (catracas inteligentes e leitores NFC) para otimizar a entrada em grandes eventos e coletar métricas de fluxo de público.

Sistema de Recomendação Personalizada: Implementar um motor de recomendação que utilize o histórico de compras, as avaliações ao vivo e as preferências explícitas do usuário para sugerir novos eventos com maior precisão e engajamento.

Expansão para Bilhetagem de Transporte Integrada: Estudar a possibilidade de integrar a compra do ingresso do evento com a bilhetagem de transporte público local, facilitando a logística do Usuário Cliente até o local do evento.

Em suma, o Evenza é mais do que uma prova de conceito; é uma base funcional que demonstra o potencial da inovação centrada no usuário para redefinir a experiência de compra e gestão de eventos no ambiente digital.

7.2. Considerações Finais

Em última análise, o Evenza provou ser uma solução robusta e viável que cumpre seu propósito de redefinir a experiência de compra e gestão de ingressos, superando desafios comuns do mercado através de uma abordagem centrada no usuário e transparente. Os resultados alcançados, notadamente a funcionalidade de Avaliação ao Vivo, demonstram a aplicação efetiva do conhecimento técnico para solucionar problemas sociais e comerciais. O desenvolvimento deste projeto forneceu uma valiosa experiência prática à equipe, reforçando a importância de projetar sistemas com base em análises de mercado reais. Com a base funcional estabelecida, o Evenza não se limita a um trabalho acadêmico, mas se apresenta como uma plataforma com potencial de crescimento e evolução contínua através das linhas de estudo sugeridas, pavimentando o caminho para um ecossistema de eventos mais justo e interativo.
# REFERÊNCIAS

http://portal.pucminas.br/imagedb/documento/DOC_DSC_NOME_ARQUI20160217102425.pdf

**[1]** - ABRAPE. ABRAPE prevê R$ 141 bilhões em consumo e forte expansão de empregos no setor de eventos, em 2025. [S. l.], 21 jan. 2025. Disponível em: https://www.abrape.com.br/abrape-preve-r-141-bilhoes-em-consumo-e-forte-expansao-de-empregos-no-setor-de-eventos-em-2025/. 

**[2]** - RADAR ECONÔMICO. Setor de ingressos online deve movimentar mais de US$ 100 bilhões até 2029. Veja, [S. l.], 10 jun. 2025. Disponível em: https://veja.abril.com.br/coluna/radar-economico/setor-de-ingressos-online-deve-movimentar-mais-de-us-100-bilhoes-ate-2029/. Acesso em: 26 ago. 2025.

**[3]** - FUSION MEDIA LIMITED. LYV - Cotação Hoje | Ações Live Nation Entertainment - Investing.com. [S. l.], [2025]. Disponível em: https://br.investing.com/equities/live-nation-entertainment-inc. Acesso em: 26 ago. 2025..

**[4]** - SYMPLA. Sobre a Sympla. [S. l.], [2025]. Disponível em: https://www.sympla.com.br/sobre-sympla. Acesso em: 26 ago. 2025.

**[5]** - GOOGLE FINANÇAS. Preços e notícias sobre as ações CTS Eventim AG & Co. KGaA (EVD). [S. l.], [2025]. Disponível em: https://www.google.com/finance/quote/EVD:ETR?hl=pt. Acesso em: 26 ago. 2025.

**[6]** - RECLAME AQUI. Sobre nós. [s.d.]. Disponível em: [https://www.reclameaqui.com.br/sobre/]. Acesso em: 09 set. 2025.

**[7]** - PALMEIRA, Carlos. Procon notifica Eventim para explicar sobre problemas na venda de ingressos online. TecMundo. 11 ago. 2023. Disponível em: [https://www.tecmundo.com.br/mercado/267496-procon-notifica-eventim-sobre-problemas-venda-ingressos.htm
]. Acesso em: 09 set. 2025.

**[8]** - EVENTIM. Eventim Brasil. [s.d.]. Disponível em: https://www.eventim.com.br/. Acesso em: 09 set. 2025.

**[9]** - SYMPLA. Sympla. [s.d.]. Disponível em: https://www.sympla.com.br/. Acesso em: 09 set. 2025.

**[10]** - TICKETMASTER. Ticketmaster Brasil. [s.d.]. Disponível em: https://www.ticketmaster.com.br/. Acesso em: 09 set. 2025.

# APÊNDICES


_Atualizar os links e adicionar novos links para que a estrutura do código esteja corretamente documentada._


## Apêndice A - Código fonte

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end


## Apêndice B - Apresentação final


[Slides da apresentação final](presentations/)


[Vídeo da apresentação final](video/)






