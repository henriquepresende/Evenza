# 6. Interface do sistema

*Visão geral da interação do usuário por meio das telas do sistema. Apresente as principais interfaces da plataforma.*

## 6.1. Telas do processo 1 - Gestão de Usuário

### Tela de Login
A tela de Login do sistema Evenza é projetada para ser intuitiva e visualmente atraente, mantendo a experiência do usuário simples e segura, alinhada com os objetivos de usabilidade da plataforma. O design utiliza uma abordagem de layout dividido, contrastando um ambiente visual imersivo com uma área de formulário limpa e direta.

**Botão Principal (Ação):**
O botão "ENTRAR" é o elemento de ação primário, utilizando uma cor de destaque (azul-escuro) que chama a atenção, com texto em branco para alto contraste.

**Ação Secundária (Cadastro):**
Abaixo do botão de login, é oferecida a opção de registro para novos usuários através da pergunta "Não é cadastrada?" seguida por um link "Crie sua conta aqui". Este link é crucial para direcionar o usuário não registrado para o fluxo de cadastro, garantindo que a tela de login não seja um ponto de atrito.

![Tela de Login](images/WhatsApp%20Image%202025-11-30%20at%2001.00.56%20%282%29.jpeg)

### Tela de Cadastro de Usuário
A tela de Cadastro de Usuário (Criação de Conta) do Evenza mantém o mesmo padrão visual e estrutural da tela de login, utilizando um layout dividido para balancear a comunicação da marca com a necessidade funcional de coleta de dados. Seu objetivo é facilitar o preenchimento dos dados básicos exigidos, garantindo um processo de registro simples e direto.

**Botão Principal (Ação):**
O botão "CADASTRAR" é o elemento de ação primário, utilizando a cor de destaque (azul-escuro) para finalizar o processo de registro, permitindo que o usuário se torne um "Usuário Cliente" ou "Usuário Organizador" na próxima etapa.

![Tela de Cadastro](img.png)

### Tela de Perfil
A tela de Perfil atua como a garantia de controle do Usuário Cliente sobre seus dados e sua experiência na plataforma. O design deve ser limpo e funcional, utilizando cartões e ícones claros para separar as diferentes seções (Dados Pessoais, Compras, Segurança). Esta tela é vital para solidificar a confiança do usuário no Evenza, assegurando que o gerenciamento de sua conta seja, de fato, "simples e seguro".

**Informações Pessoais:** Permite a visualização e edição dos dados básicos cadastrados (Nome, Email, Telefone, Data de Nascimento, CPF). É crucial que haja um campo para atualizar a Senha, garantindo a segurança da conta.

**Funcionalidade:** Um botão de "Salvar Alterações" deve estar presente para confirmar qualquer modificação nos dados.

**Histórico de Compras:** Uma lista cronológica de todos os ingressos adquiridos, com detalhes do evento (nome, data, valor e status).

**Funcionalidade:** Cada item na lista deve ter um link para reenvio do ingresso digital ou acesso à seção de "Meus Ingressos".

**Configurações de Segurança:**
- Opção de Login Social: Gerenciamento de contas de redes sociais vinculadas, se houver.
- Autenticação de Dois Fatores (2FA): Opção para aumentar a segurança da conta.

![Tela de Perfil](img_1.png)

### Tela "Alterar Meus Dados"
A tela "Alterar Meus Dados" cumpre o requisito de gestão segura da conta. O design é limpo e profissional, utilizando o contraste de cores para guiar a navegação. A distinção clara entre campos editáveis e não editáveis (como o CPF) aumenta a segurança e a transparência.

**Dados Pessoais:**
- Nome Completo: Campo editável
- Nascimento: Campo editável com ícone de calendário
- CPF: Campo de visualização (não editável)
- Sexo: Campo de seleção (dropdown)
- Telefone: Campo editável

**Dados Cadastrais:** Presume-se que o usuário continuaria rolando a tela para ver as demais informações, como Email e Senha.

**Imagem do Perfil:** Uma grande imagem circular do usuário é exibida com ícone de lápis para edição.

**Botão de Ação:** Botão "Excluir" para encerramento da conta (requer confirmação).

![Tela Alterar Meus Dados](img_2.png)

### Tela "Meu Perfil"
A tela "Meu Perfil" é a base de todas as operações de conta. Seu design minimalista e focado em dados visa a clareza. Ao listar as informações de Nome, Email e a Senha ofuscada, a tela rapidamente confirma ao usuário que ele está logado na conta correta.

**Informações de identificação:**
- Nome: Exibe o nome completo do usuário
- Email: Exibe o endereço de e-mail
- Senha: Campo de segurança com asteriscos e ícone para alteração
- Imagem do Perfil: Foto de perfil do usuário
- Botão "Excluir": Para encerramento da conta

![Tela Meu Perfil](img_3.png)

## 6.2. Telas do processo 2 - Gestão De Eventos

### Painel de Eventos
O Painel de Eventos é uma ferramenta analítica e de gestão. O design utiliza cartões de resumo e uma tabela organizada para transformar dados complexos em informações acionáveis.

**Identificação do Evento:** Colunas com Nome do Evento, Categoria e Local.

**Datas e Status:**
- Data: Data de realização do evento
- Status: Situação atual (Publicado, Em Rascunho, Finalizado)

**Métricas de Venda:**
- Vendas: Número de ingressos vendidos
- Visualizações: Número de visitas à página do evento

**Ações:** Botão ou ícone de ação para editar cada evento.

![Painel de Eventos](img_4.png)

### Tela de Gestão Detalhada de Evento
Esta tela é o coração da administração pós-cadastro para o organizador. Seu design prioriza a visualização analítica, utilizando cores e gráficos para destacar a performance do evento.

**Cabeçalho e Identificação:**
- Título do evento em destaque
- Menu de ações (Edição, Status)

**Cartões de Métricas Detalhadas:**
- Ingressos Vendidos
- Receita Gerada
- Taxa de Ocupação
- Avaliações ao Vivo (Média)

**Painéis de Gestão e Relatórios:**
- Painel de Ingressos (Lotes, Status de Vendas)
- Relatórios de Avaliação (Gráficos, feed de comentários)
- Gerenciamento de Participantes (Lista de Check-in)

![Gestão Detalhada de Evento - Parte 1](img_5.png)
![Gestão Detalhada de Evento - Parte 2](img_6.png)

### Tela "Meus Eventos"
A tela "Meus Eventos" é a interface que concretiza a promessa de facilitar o acesso aos eventos. Seu design minimalista e o uso de cartões ativos fornecem uma experiência de navegação rápida.

**Listagem de Eventos:**
- Cartões de Evento compactos e horizontais
- Miniatura Visual para identificação rápida
- Detalhes Chave (nome, data)
- Status (ponto verde "Ativo")

**Ação de Criação:** Botão "+ Adicionar Evento" em destaque.

![Tela Meus Eventos](img_7.png)

### Tela de Exploração de Eventos
A tela de Exploração de Eventos é o principal ponto de contato do cliente com o produto. Seu design é focado na descoberta, utilizando uma combinação de busca livre e filtros detalhados.

**Elementos Principais:**
- Barra de Busca proeminente
- Menu de Navegação Superior (Ao Vivo, Mapa, Carrinho, Perfil)
- Conjunto de filtros (Categoria, Data, Preço)
- Cartões de Evento visuais com imagem, nome, local, data e horário

![Tela de Exploração de Eventos](img_9.png)

### Visualizar Sumário Executivo
O "Visualizar Sumário Executivo" é uma ferramenta de gestão estratégica com design limpo e cores funcionais.

**Conteúdo:**
- Eventos em Destaque (Mais Rentável, Melhor Avaliação)
- Resumo de Ocorrências (eventos finalizados, picos de feedback)

![Sumário Executivo](img_8.png)

### Tela de Criação/Edição de Eventos
A tela de Criação/Edição de Eventos utiliza um design vertical focado na completude das informações.

**Seções Numeradas:**
1. **Local do Evento:** Nome, CEP, Endereço, Número, Complemento, Bairro, Cidade, UF
2. **Informações Básicas:** Nome do Evento, Upload da Capa, Categoria
3. **Data do Evento:** Data/Horário Início, Data/Horário Fim
4. **Ingressos:** Botão "+ Ingresso" para gerenciamento de lotes

![Criação/Edição de Eventos - Parte 1](img_12.png)
![Criação/Edição de Eventos - Parte 2](img_10.png)
![Criação/Edição de Eventos - Parte 3](img_11.png)

### Modal "Editar Ingresso"
Esta modal é uma ferramenta de gestão financeira crucial. O design é direto e sem distrações.

**Campos:**
- Título do Ingresso
- Quantidade de Ingressos
- Valor do Ingresso
- Total do Ingresso (com taxas)
- Início da Venda (data/horário)
- Fim da Venda (data/horário)

**Botões:** Salvar Alterações, Cancelar, Fechar (X)

![Modal Editar Ingresso](img_13.png)

### Modal "Criar Ingresso"
A modal "Criar Ingresso" é desenhada para ser rápida e eficiente, minimizando o atrito na fase de setup do evento.

**Campos:**
- Título do Ingresso
- Quantidade de Ingressos
- Valor do Ingresso
- Total do Ingresso (com taxas)
- Data/Horário Início
- Data/Horário Fim

**Botões:** Criar Ingresso, Cancelar

![Modal Criar Ingresso](img_14.png)

### Tela "Visualizar Mapa"
A tela "Visualizar Mapa" cumpre um papel estratégico ao transformar a busca de eventos de uma experiência de lista para uma experiência visual e geográfica.

**Elementos:**
- Mapa geográfico da região
- Pontos de Interesse (pins) para eventos
- Informação Rápida ao passar o mouse
- Barra de Busca e controles do mapa
- Contador de Eventos visíveis

![Visualizar Mapa](img_15.png)

## 6.3. Telas do processo 3 - Compra e Venda de Ingressos

### Tela "Confirmar Carrinho"
A tela "Confirmar Carrinho" é o ponto de validação da compra. Seu design é projetado para minimizar erros e garantir que o Usuário Cliente tenha total ciência do que está adquirindo.

**Seção de Itens:**
- Detalhes do Evento (nome, data, horário, local)
- Ingressos Selecionados (tipo, quantidade)
- Ajuste de Itens (remover/alterar quantidade)

**Resumo Financeiro:**
- Subtotal
- Taxa de Serviço (transparente)
- Total

**Botão:** "CONFIRMAR COMPRA / PROSSEGUIR PARA O PAGAMENTO"

![Confirmar Carrinho](img_16.png)

### Tela "Confirmar Dados"
A tela "Confirmar Dados" é um portal de segurança e compliance. Seu design é focado e direto, garantindo que o cliente revise as informações críticas.

**Valor Total:** Exibido para contexto e transparência

**Dados Pessoais (editáveis):**
- Nome
- E-Mail
- CPF (geralmente não editável após validação)

**Botão:** "Ir para o Pagamento"

![Confirmar Dados](img_17.png)

### Modal "Confirmar Pagamento"
A modal "Confirmar Pagamento" é o último ponto de interação do Usuário Cliente antes de receber seu ingresso. O design prioriza a simplicidade e a confiabilidade.

**Elementos:**
- Título e instrução clara
- QR Code do PIX em destaque
- Código Copia e Cola com botão de cópia
- Botão "Confirmar Compra" (após pagamento)

![Confirmar Pagamento](img_18.png)

### Tela "Meus Ingressos"
A tela "Meus Ingressos" é a prova final da transação. Seu design minimalista e direto garante que o cliente encontre rapidamente o ingresso.

**Listagem:**
- Cartões visuais organizados
- Miniatura do evento
- Nome do Evento
- Data e Horário
- Botão "Baixar PDF" (QR Code/código de barras)

![Meus Ingressos](img_19.png)

## 6.4. Telas do processo 4 - Avaliação ao vivo

### Seção "Ao Vivo Agora"
A seção "Ao Vivo Agora" é um recurso de alto engajamento. Seu design foca na urgência e relevância do momento.

**Elementos:**
- Título "Ao Vivo Agora"
- Indicador de Status animado (ponto verde piscante)
- Cartões de eventos em andamento com tag "AO VIVO"
- Acesso à página de interação e avaliação

![Ao Vivo Agora](img_20.png)

### Página de Interação "Ao Vivo"
A funcionalidade "Ao Vivo Agora" transcende a mera venda de ingressos, estabelecendo o Evenza como uma plataforma social de experiência em tempo real.

**Funcionalidades:**
- Envio de notas e comentários em tempo real
- Visualização de comentários de outros usuários
- Opção de resposta para fomentar conversação
- Construção de comunidade em torno do evento

![Interação Ao Vivo - Parte 1](img_21.png)
![Interação Ao Vivo - Parte 2](img_22.png)
![Interação Ao Vivo - Parte 3](img_23.png)
![Interação Ao Vivo - Parte 4](img_24.png)
