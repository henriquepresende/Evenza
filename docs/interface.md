
## 6. Interface do sistema

_Visão geral da interação do usuário por meio das telas do sistema. Apresente as principais interfaces da plataforma._

## 6.1. Telas do processo 1 - Gestão de Usuário

_A tela de Login do sistema Evenza é projetada para ser intuitiva e visualmente atraente, mantendo a experiência do usuário simples e segura, alinhada com os objetivos de usabilidade da plataforma. O design utiliza uma abordagem de layout dividido, contrastando um ambiente visual imersivo com uma área de formulário limpa e direta.

Botão Principal (Ação):

O botão "ENTRAR" é o elemento de ação primário, utilizando uma cor de destaque (azul-escuro) que chama a atenção, com texto em branco para alto contraste.

Ação Secundária (Cadastro):

Abaixo do botão de login, é oferecida a opção de registro para novos usuários através da pergunta "Não é cadastrada?" seguida por um link "Crie sua conta aqui". Este link é crucial para direcionar o usuário não registrado para o fluxo de cadastro, garantindo que a tela de login não seja um ponto de atrito.

![WhatsApp Image 2025-11-30 at 01.00.56 (2).jpeg](images/WhatsApp%20Image%202025-11-30%20at%2001.00.56%20%282%29.jpeg)

_A tela de Cadastro de Usuário (Criação de Conta) do Evenza mantém o mesmo padrão visual e estrutural da tela de login, utilizando um layout dividido para balancear a comunicação da marca com a necessidade funcional de coleta de dados. Seu objetivo é facilitar o preenchimento dos dados básicos exigidos (conforme a Seção 3.2 do trabalho), garantindo um processo de registro simples e direto.._

Botão Principal (Ação):

O botão "CADASTRAR" é o elemento de ação primário, utilizando a cor de destaque (azul-escuro) para finalizar o processo de registro, permitindo que o usuário se torne um "Usuário Cliente" ou "Usuário Organizador" na próxima etapa.
![img.png](img.png)
A tela de Perfil atua como a garantia de controle do Usuário Cliente sobre seus dados e sua experiência na plataforma. O design deve ser limpo e funcional, utilizando cartões e ícones claros para separar as diferentes seções (Dados Pessoais, Compras, Segurança). Esta tela é vital para solidificar a confiança do usuário no Evenza, assegurando que o gerenciamento de sua conta seja, de fato, "simples e seguro".
Informações Pessoais: Permite a visualização e edição dos dados básicos cadastrados (Nome, Email, Telefone, Data de Nascimento, CPF). É crucial que haja um campo para atualizar a Senha, garantindo a segurança da conta.

Funcionalidade: Um botão de "Salvar Alterações" deve estar presente para confirmar qualquer modificação nos dados.

Histórico de Compras: Uma lista cronológica de todos os ingressos adquiridos, com detalhes do evento (nome, data, valor e status).

Funcionalidade: Cada item na lista deve ter um link para reenvio do ingresso digital ou acesso à seção de "Meus Ingressos".

Configurações de Segurança:

Opção de Login Social: Gerenciamento de contas de redes sociais vinculadas, se houver.

Autenticação de Dois Fatores (2FA): Opção para aumentar a segurança da conta (sugerido para reforçar a "segurança").
![img_1.png](img_1.png)

A tela "Alterar Meus Dados" cumpre o requisito de gestão segura da conta. O design é limpo e profissional, utilizando o contraste de cores para guiar a navegação. A distinção clara entre campos editáveis e não editáveis (como o CPF) aumenta a segurança e a transparência. A inclusão de um menu lateral bem definido (Perfil, Meus Dados, Meus Eventos, Meus Pedidos) estabelece uma estrutura de painel de controle completa, diferenciando o Evenza pela organização e facilidade de acesso às ferramentas do usuário.
Quando o item "Meus Dados" é selecionado, esta área exibe o formulário completo de gerenciamento das informações pessoais, sob o título "Alterar Meus Dados".

Dados Pessoais:

Nome Completo: Campo editável exibindo o nome completo do usuário (ex: João Prado Campos).

Nascimento: Campo editável exibindo a data de nascimento, com um ícone de calendário.

CPF: Campo de visualização. É notado que o CPF não pode ser alterado, o que é indicado por uma nota em texto menor abaixo do campo: "O CPF não pode ser alterado."

Sexo: Um campo de seleção (dropdown) que permite ao usuário alterar o sexo cadastrado.

Telefone: Campo editável exibindo o telefone de contato.

Dados Cadastrais: (Presume-se que o usuário continuaria rolando a tela para ver as demais informações, como Email e Senha, que são essenciais para o cadastro.)

Imagem do Perfil: No lado direito da tela, uma grande imagem circular do usuário é exibida. Um pequeno ícone de lápis no canto superior direito da imagem sugere a funcionalidade de editar ou carregar uma nova foto de perfil.

Botão de Ação: O botão "Excluir" (localizado no canto inferior direito, abaixo da imagem) está visível, indicando a funcionalidade de encerramento da conta, que requer uma modal de confirmação. O botão de Salvar Alterações (não visível nesta captura) é essencial para esta seção.

![img_2.png](img_2.png)

A tela "Meu Perfil" é a base de todas as operações de conta. Seu design minimalista e focado em dados visa a clareza. Ao listar as informações de Nome, Email e a Senha ofuscada, a tela rapidamente confirma ao usuário que ele está logado na conta correta e oferece os pontos de partida para ações mais detalhadas, como editar dados (via Meus Dados) ou alterar a senha (via clique no ícone ao lado da senha).
O painel central é intitulado "Meu Perfil" e apresenta as informações de identificação do usuário de forma clara e não-editável (nesta visualização):

Nome: Campo simples que exibe o nome completo do usuário (Ex: João Prado Campos).

Email: Campo simples que exibe o endereço de e-mail do usuário (Ex: jpradocampos@gmail.com).

Senha: Campo de segurança que exibe a senha completamente ofuscada por asteriscos. Ao lado, há um ícone de olho (ou similar) que, presume-se, permite a navegação para a tela de "Alterar Senha" ou a visualização temporária da mesma.

Imagem do Perfil: Uma grande imagem circular no lado direito exibe a foto de perfil do usuário, reforçando a personalização da conta.

Botão de Ação: O botão "Excluir" aparece no canto inferior direito da tela. Embora não seja o foco principal, ele está consistentemente posicionado para permitir o encerramento da conta, reforçando o controle do usuário sobre seus dados.
![img_3.png](img_3.png)
## 6.2. Telas do processo 2 - Gestão De eventos

O Painel de Eventos é uma ferramenta analítica e de gestão. O design utiliza cartões de resumo e uma tabela organizada para transformar dados complexos em informações acionáveis. Esta tela é fundamental para o Usuário Organizador, pois permite o acompanhamento em tempo real das métricas de vendas e visualizações, cumprindo integralmente o objetivo de auxiliar na administração e otimização dos eventos.

Identificação do Evento: Colunas com o Nome do Evento, a Categoria (ex: Show, Palestra) e o Local.

Datas e Status:

Data: A data de realização do evento.

Status: Indica a situação atual do evento (ex: Publicado, Em Rascunho, Finalizado).

Métricas de Venda (Performance):

Vendas: Mostra o número específico de ingressos vendidos para aquele evento.

Visualizações: Acompanha o número de vezes que a página do evento foi visitada, ajudando o organizador a medir a eficácia da divulgação (conforme mencionado na Seção 3.2 do trabalho).

Ações: Para cada evento listado, há um botão ou ícone de ação (ex: ícone de lápis para Editar) que direciona o organizador para a tela de gestão detalhada daquele evento específico.
![img_4.png](img_4.png)

Esta tela é o coração da administração pós-cadastro para o organizador. Seu design prioriza a visualização analítica, utilizando cores e gráficos para destacar a performance do evento (Vendas, Receita e, principalmente, Avaliações ao Vivo). A consolidação das ferramentas de edição e dos dados de monitoramento em um único local garante que o organizador possa tomar decisões informadas e rápidas para a gestão eficiente do seu evento.

O layout desta tela é complexo e analítico, projetado para consolidar informações em tempo real e fornecer acesso a ferramentas de gestão.

1. Cabeçalho e Identificação do Evento

Título: Exibe o nome do evento em destaque (Ex: "Festa de Lançamento Tech Solutions").

Menu de Ações:

Botão de Edição: Permite ao organizador voltar à tela de Cadastro de Eventos para alterar informações básicas, ingressos ou configurações.

Botão de Status: Permite alterar o status do evento (ex: de Publicado para Rascunho ou Cancelado).

2. Cartões de Métricas Detalhadas (Dashboard)

Uma série de cartões exibe os indicadores de desempenho (KPIs) mais críticos, com dados atualizados:

Ingressos Vendidos: Número absoluto de ingressos vendidos até o momento.

Receita Gerada: Valor total arrecadado.

Taxa de Ocupação: Percentual de ingressos vendidos em relação à capacidade total do evento.

Avaliações ao Vivo (Média): Exibe a nota média das avaliações em tempo real (diferencial do Evenza), permitindo ao organizador medir a satisfação atual do público.

3. Painéis de Gestão e Relatórios

A área principal do conteúdo é dedicada a módulos de gestão detalhada:

Painel de Ingressos:

Lotes: Exibe uma tabela com os diferentes lotes de ingressos criados (ex: Lote 1, VIP, Meia-Entrada).

Status de Vendas por Lote: Mostra quantos ingressos de cada lote foram vendidos e quantos ainda estão disponíveis.

Ação: Botão para Adicionar Novo Lote ou Editar Preços.

Relatórios de Avaliação (Feedback):

Gráficos e tabelas detalham as Avaliações ao Vivo, mostrando a distribuição de notas (ex: quantas estrelas foram dadas) e, potencialmente, um feed de comentários ou insights em tempo real. Este painel é crucial para o monitoramento da satisfação do público durante o evento.

Gerenciamento de Participantes:

Uma lista de todos os compradores, com filtros de busca e a opção de gerar uma Lista de Check-in para controle de acesso no dia do evento.

![img_5.png](img_5.png)
![img_6.png](img_6.png)

A tela "Meus Eventos" é a interface que concretiza a promessa de facilitar o acesso aos eventos. Seu design minimalista e o uso de cartões ativos fornecem uma experiência de navegação rápida. A inclusão da função de "Adicionar Evento" diretamente no painel do cliente é um ponto estratégico que incentiva o crescimento da plataforma ao convidar usuários a se tornarem organizadores.

Listagem de Eventos:

Cartões de Evento: Cada evento é representado por um cartão compacto e horizontal, projetado para fácil visualização e toque em dispositivos móveis.

Miniatura Visual: Uma pequena imagem (miniatura) do evento (Ex: THIAGO VENTURA) é exibida no lado esquerdo, oferecendo rápida identificação visual.

Detalhes Chave: O nome do evento e a data de realização (Ex: "THIAGO VENTURA Sexta-Feira 05/12/2025") são exibidos de forma clara.

Status: Um indicador de status (ponto verde) é exibido no lado direito com o texto "Ativo", informando ao usuário que o evento está disponível e que, se ele já comprou o ingresso, pode estar próximo ou já iniciado.

Funcionalidade: O clique no cartão deve levar o usuário diretamente para a página de detalhes do evento, onde ele poderá acessar seu ingresso e, se o evento estiver em andamento, iniciar a Avaliação ao Vivo (funcionalidade chave do Evenza).

Ação de Criação:

O botão "+ Adicionar Evento" é exibido em destaque no centro inferior da tela. Embora a tela seja para o "Cliente", a presença deste botão confirma que o Usuário Cliente também pode transitar para o papel de Usuário Organizador a qualquer momento, acessando a tela de Cadastro de Eventos (Seção 3.2 do trabalho).

![img_7.png](img_7.png)

A tela de Exploração de Eventos é o principal ponto de contato do cliente com o produto. Seu design é focado na descoberta, utilizando uma combinação de busca livre e filtros detalhados. A interface garante que o processo de "pesquisar, selecionar, [e] comprar" seja o mais prático e transparente possível, fundamental para a experiência positiva do Usuário Cliente.


conteúdo principal exibe os eventos em formato de cartões (cards) visuais:

Cartão de Evento: Cada evento é representado por um cartão que combina imagem e informações essenciais.

Miniatura Visual: Uma imagem do evento (ex: a foto do comediante Thiago Ventura) é o elemento visual primário.

Nome e Local: O título do evento (em destaque) e o local (ex: BELO HORIZONTE - MG) são exibidos logo abaixo.

Data e Horário: Informações logísticas essenciais (Ex: SEX, 05 DE DEZ., 19:00) são apresentadas de forma clara para auxiliar a decisão de compra.

Funcionalidade: O clique no cartão direciona o Usuário Cliente para a página de Detalhes do Evento (Cliente), onde ele pode ler a descrição completa e selecionar o tipo de ingresso.

Barra de Busca: Um campo de texto proeminente no topo ("Buscar Momentos") permite que o usuário pesquise eventos por nome, artista ou descrição.

Menu de Navegação Superior: Ícones e botões de ação rápida estão localizados no canto superior direito:

Ao Vivo (Link): Destaca os eventos que estão ocorrendo no momento, o que se alinha à funcionalidade de Avaliação ao Vivo do Evenza.

Mapa (Link): Permite a visualização dos eventos em um mapa geográfico, facilitando a pesquisa por proximidade.

Carrinho (Link): Acesso à cesta de compras para finalização da aquisição de ingressos.

Perfil/Login (Link): Acesso ao painel do usuário ou opção de login/logout.

Abaixo da barra de busca principal, há um conjunto de filtros essenciais para refinar a pesquisa:

Categoria: Um dropdown para selecionar o tipo de evento (ex: Shows, Cursos, Teatro, Esporte).

Data: Um seletor de data (dd/mm/aaaa) para filtrar eventos por período.

Preço: Um dropdown para filtrar por faixa de preço ou eventos gratuitos.
![img_9.png](img_9.png)
O "Visualizar Sumário Executivo" é uma ferramenta de gestão estratégica com design limpo e cores funcionais (para gráficos). Ao consolidar métricas financeiras e de satisfação em um único painel, a tela cumpre a função de fornecer o insight necessário para a gestão eficaz, garantindo que as decisões de investimento e planejamento do Usuário Organizador sejam baseadas em dados consolidados da plataforma Evenza.

Eventos em Destaque: Uma seção que lista o Evento Mais Rentável e o Evento com Melhor Média de Avaliação, com o nome do evento e a métrica correspondente, incentivando a replicação de sucesso.

Resumo de Ocorrências: Uma tabela simples listando eventos recentes que tiveram status "Finalizado" ou que tiveram picos de feedback positivo/negativo nas Avaliações ao Vivo.

Conclusão de Design e Funcionalidade

![img_8.png](img_8.png)

A tela de Criação/Edição de Eventos utiliza um design vertical focado na completude das informações. A separação por blocos numerados e intitulados (1. Local, 2. Informações, etc.) assegura que o Usuário Organizador preencha todos os dados necessários para que o evento esteja apto para a venda e seja facilmente encontrado pelos Usuários Clientes.
Local do Evento

Esta seção é dedicada à logística e localização precisa, sendo crucial para a busca geográfica do Usuário Cliente:

Nome do Local: Campo de texto simples (ex: "Clube da Esquina").

CEP, Endereço, Número, Complemento, Bairro, Cidade, UF: Campos detalhados para garantir o cadastro completo do endereço físico do evento.

Informações Básicas

Foca na identificação e na visualização primária do evento:

Nome do Evento: Campo de texto para o título principal.

Upload da Capa: Uma área de upload com instrução ("Faça Upload da capa do seu evento") para adicionar a imagem principal que será exibida nos cartões de evento da tela de Exploração.

Categoria: Um campo dropdown para classificar o evento (ex: Show, Curso, Workshop, Festa), essencial para a filtragem.
Informações Básicas

Foca na identificação e na visualização primária do evento:

Nome do Evento: Campo de texto para o título principal.

Upload da Capa: Uma área de upload com instrução ("Faça Upload da capa do seu evento") para adicionar a imagem principal que será exibida nos cartões de evento da tela de Exploração.

Categoria: Um campo dropdown para classificar o evento (ex: Show, Curso, Workshop, Festa), essencial para a filtragem.

Data do Evento

Define o cronograma e a duração do evento:

Data Início e Horário: Define quando o evento começa.

Data Fim e Horário: Define quando o evento termina ou a duração prevista.Esta seção é crítica e está alinhada ao objetivo de "Gerir a venda de ingressos". É o ponto de partida para definir a estratégia comercial:

Gerenciamento de Lotes: Um botão com o símbolo de mais ("+ Ingresso") indica a funcionalidade de adicionar diferentes tipos e lotes de ingressos (ex: Lote 1, VIP, Meia-Entrada).

Presume-se que, ao clicar, abre-se um modal para definir nome do lote, quantidade, preço e período de venda.
![img_12.png](img_12.png)
![img_10.png](img_10.png)
![img_11.png](img_11.png)

Esta modal é uma ferramenta de gestão financeira crucial. O design é direto e sem distrações, exigindo que o organizador defina o custo e a quantidade do lote. Ao explicitar o "Total do Ingresso" (já com a taxa), a Evenza cumpre o requisito de transparência total de custos e taxas, tanto para o organizador quanto, indiretamente, para o cliente final. A funcionalidade de definir o período de venda permite a criação de lotes promocionais e a gestão dinâmica de preços.

Título do Ingresso: Campo de texto simples (Ex: "Ingresso inteira") para nomear o lote ou tipo de ingresso.

Quantidade de Ingressos: Campo numérico para definir o estoque total de ingressos disponíveis neste lote (Ex: "3000").

Valor do Ingresso: Campo monetário para o preço base do ingresso (Ex: "R$ 80,00").

Total do Ingresso: Campo de leitura (ou calculado) que exibe o valor final cobrado ao cliente, incluindo taxas (Ex: "R$ 84,00"). A diferença entre o "Valor do Ingresso" e o "Total do Ingresso" é fundamental para a transparência da plataforma, pois explicita a taxa de serviço cobrada.

Esta seção gerencia a validade e a cronologia dos lotes, controlando a virada de preços e a escassez:

Início da Venda: Campo de data e horário para definir quando as vendas deste lote serão iniciadas (Ex: "2025-11-29 19:00").

Fim da Venda: Campo de data e horário para definir a data e hora limite para a compra deste lote (Ex: "2025-12-04 12:00").

Salvar Alterações: Botão de confirmação (em destaque, geralmente azul ou verde) que aplica todas as modificações no lote de ingresso e fecha a modal.

Cancelar: Botão de cancelamento (geralmente vermelho) que descarta as alterações e fecha a modal.

Fechar: Um ícone "X" no canto superior direito para fechar a modal.
![img_13.png](img_13.png)

A modal "Criar Ingresso" é desenhada para ser rápida e eficiente, minimizando o atrito na fase de setup do evento. Ela cumpre o requisito de dar total autonomia ao Usuário Organizador para definir sua estratégia comercial (lotes e preços) e garante que a Evenza mantenha a transparência ao exibir o valor total cobrado ao cliente.

Esta seção é o núcleo da criação, definindo as características do ingresso que será colocado à venda:

Título do Ingresso: Campo de texto simples (Ex: "Ingresso Único", "Meia-Entrada", "VIP"). Define o nome público do lote.

Quantidade de Ingressos: Campo numérico obrigatório (Ex: "100"). Estabelece o limite de estoque deste lote específico, crucial para a gestão da capacidade do evento.

Valor do Ingresso: Campo monetário (Ex: "R$ 80,00"). É o preço base definido pelo organizador.

Total do Ingresso: Campo de leitura (ou calculado) (Ex: "R$ 0,00"). Exibe o valor final que o cliente pagará, já incluindo as taxas de serviço da Evenza. A clareza deste campo garante a transparência total sobre a precificação.

Esta seção define o cronograma de vendas, permitindo a criação de lotes promocionais e a gestão de virada de preço:

Data Início / Horário Início: Define o momento exato em que o novo lote ficará disponível para compra no site.

Data Fim / Horário Fim: Define o momento em que as vendas deste lote serão automaticamente encerradas, dando lugar ao próximo lote ou esgotando a venda.

Criar Ingresso: Botão de confirmação em destaque (geralmente azul) que, ao ser acionado, cria o novo lote de ingresso com as configurações definidas e o adiciona à lista de ingressos do evento.

Cancelar: Botão que descarta o preenchimento e fecha a modal, retornando à tela principal de edição de eventos.

![img_14.png](img_14.png)

A tela "Visualizar Mapa" cumpre um papel estratégico ao transformar a busca de eventos de uma experiência de lista para uma experiência visual e geográfica. O design é intuitivo, e a atividade principal de explorar e encontrar eventos por proximidade é facilitada pelos marcadores visuais. Esta funcionalidade é crucial para o objetivo de eficiência na pesquisa e seleção de eventos, especialmente em mercados de grande volume onde a localização é um fator decisivo para o cliente.

Visualização: Exibe um mapa geográfico da região do usuário ou da última área pesquisada.

Pontos de Interesse (Pins): Os eventos cadastrados na Evenza (e que atendem aos filtros de pesquisa ativos) são representados no mapa por marcadores visuais (pins).

Informação Rápida: Ao clicar ou passar o mouse sobre um marcador (pin), uma pequena miniatura ou balão de informação é exibido, mostrando o Nome do Evento e, possivelmente, uma imagem de capa, permitindo a identificação rápida sem sair do mapa.

Embora a tela seja focada no mapa, ela mantém elementos de controle para o usuário:

Barra de Busca: A barra de pesquisa superior ("Buscar Eventos" ou "Buscar Momentos") continua presente, permitindo refinar a pesquisa (por nome, categoria, etc.) sem sair do modo mapa.

Controles do Mapa: Ícones padrão de mapa para zoom (+ e -) e para centralizar a visualização na localização atual do usuário.

Contador de Eventos: Um pequeno indicador na parte inferior esquerda informa o número total de eventos visíveis na área atual do mapa (Ex: "1 evento visível").

A principal ação secundária é a navegação:

Navegação: O clique no marcador do evento no mapa (ou na miniatura de informação) deve direcionar o Usuário Cliente para a Tela de Detalhes do Evento (Público), onde ele pode prosseguir para a compra do ingresso.



![img_15.png](img_15.png)

## 6.3. Telas do processo 3 - Compra e Venda de Ingressos

A tela "Confirmar Carrinho" é o ponto de validação da compra. Seu design é projetado para minimizar erros e garantir que o Usuário Cliente tenha total ciência do que está adquirindo e do custo total envolvido. A clareza na separação entre o subtotal e a taxa de serviço reforça o compromisso da Evenza com a transparência de custos, um diferencial competitivo chave.

Esta seção lista todos os ingressos adicionados pelo cliente, permitindo a confirmação da seleção antes da finalização:

Detalhes do Evento: Exibe o nome do evento, a data, o horário e o local de forma resumida (Ex: "INSTITUTO INHOTIM 2025 - 18/11/2025").

Ingressos Selecionados: Lista cada tipo de ingresso e quantidade (Ex: "1 x Ingresso Inteira - Lote 4").

Ajuste de Itens: Deve incluir ícones ou botões para remover ou alterar a quantidade de itens, caso o cliente mude de ideia antes da confirmação final.

Esta seção lista todos os ingressos adicionados pelo cliente, permitindo a confirmação da seleção antes da finalização:

Detalhes do Evento: Exibe o nome do evento, a data, o horário e o local de forma resumida (Ex: "INSTITUTO INHOTIM 2025 - 18/11/2025").

Ingressos Selecionados: Lista cada tipo de ingresso e quantidade (Ex: "1 x Ingresso Inteira - Lote 4").

Ajuste de Itens: Deve incluir ícones ou botões para remover ou alterar a quantidade de itens, caso o cliente mude de ideia antes da confirmação final.

Botão "CONFIRMAR COMPRA / PROSSEGUIR PARA O PAGAMENTO": Este é o botão de ação primário e final. Ao ser clicado, o sistema congela a transação e direciona o cliente para a tela de Seleção de Método de Pagamento e Finalização, dando início ao processo de aquisição segura e confiável.

![img_16.png](img_16.png)

A tela "Confirmar Dados" é um portal de segurança e compliance. Seu design é focado e direto, garantindo que o cliente revise as informações críticas antes de se comprometer financeiramente. O destaque no CPF e no E-Mail reforça a segurança da plataforma contra fraudes e assegura que o ingresso seja entregue ao titular correto, um pilar fundamental para a aquisição segura e confiável do Evenza.

Embora o foco seja em dados pessoais, o valor total da compra é mantido visível para contexto e transparência:

Título: "Total dos Ingressos:"

Valor: Exibe o valor final total (Ex: "R$ 80,00"), servindo como um último lembrete do custo.

Os campos são pré-preenchidos com os dados cadastrais do cliente logado, mas permitem a edição (exceto o CPF, se já validado) para garantir que o ingresso seja emitido corretamente:

Nome: Campo de texto (Ex: "Joao Prado Campos"). É vital para a titularidade do ingresso.

E-Mail: Campo de e-mail (Ex: "jpradocampos@gmail.com"). Este é o endereço para onde o ingresso digital será enviado após a confirmação do pagamento.

CPF: Campo de texto formatado (Ex: "144.208.886-95"). Essencial para a segurança, emissão fiscal e cumprimento das regras de Meia-Entrada, quando aplicável.

Botão "Ir para o Pagamento": Este é o botão de ação primário e final. Ao ser clicado, e após a validação bem-sucedida dos dados, o sistema avança para a Tela de Seleção de Método de Pagamento, concluindo a fase de coleta de informações e iniciando a transação financeira.


![img_17.png](img_17.png)

A modal "Confirmar Pagamento" é o último ponto de interação do Usuário Cliente antes de receber seu ingresso. O design prioriza a simplicidade e a confiabilidade, utilizando o PIX como um método rápido e seguro. O processo garante que a aquisição segura e confiável seja concluída com sucesso e que o ingresso digital seja emitido de forma imediata.

Título da Modal: "Confirmar Pagamento".

Instrução: Uma mensagem clara orienta o usuário sobre o próximo passo (Ex: "Realize o pagamento via PIX e clique em 'Confirmar Compra'.").

O método de pagamento PIX é utilizado como exemplo para demonstrar a eficiência da plataforma:

QR Code: Exibição em destaque do QR Code do PIX. Este é o elemento central da transação, que pode ser lido pelo aplicativo bancário do cliente. * Código Copia e Cola: Abaixo do QR Code, o código de pagamento (linha digitável) é exibido.

Um Botão de Copiar é colocado ao lado do código para permitir que o cliente copie a chave rapidamente para o aplicativo de seu banco, facilitando a transação em dispositivos móveis. (Ex: o ícone de clipboard ao lado do código 0002012...).

Botão "Confirmar Compra": Este botão é a última etapa. Crucialmente, ele só deve ser clicado pelo cliente APÓS o pagamento ter sido efetivamente realizado no aplicativo bancário.

Ao ser clicado, o sistema inicia a verificação da transação junto à instituição financeira.

Sucesso: Se o pagamento for confirmado, o cliente é direcionado para a tela de Confirmação de Pedido/Ingresso Emitido.

Falha: Se o pagamento não for detectado ou falhar, o cliente é notificado com um erro e pode retornar para tentar um novo método de pagamento.


![img_18.png](img_18.png)

A tela "Meus Ingressos" é a prova final da transação. Seu design minimalista e direto garante que o cliente encontre rapidamente o ingresso que procura. A funcionalidade de "Baixar PDF" centraliza o acesso ao documento de entrada, reforçando a confiabilidade e a autonomia do usuário ao gerenciar seus pedidos na plataforma Evenza.

O item "Meus Pedidos" está selecionado no menu lateral (fundo escuro), indicando a localização atual do cliente. Outras opções de gerenciamento de conta (Perfil, Meus Dados, Meus Eventos) permanecem acessíveis.

Título: "Meus Ingressos" (ou "Meus Pedidos").

Listagem de Cartões: A área central exibe os ingressos em formato de cartões visuais e organizados.

Cada cartão representa uma compra confirmada e fornece todas as informações essenciais que o cliente precisa:

Imagem de Miniatura: Uma pequena imagem do evento (Ex: a vista do "INSTITUTO INHOTIM 2025") para identificação visual rápida.

Nome do Evento: O título principal da compra.

Data e Horário: Informação crítica sobre quando e a que horas o evento ocorrerá (Ex: "18 de novembro de 2025 às 08:00").

Botão "Baixar PDF": O elemento mais importante do cartão. Este botão permite ao cliente baixar o ingresso digital em formato PDF, pronto para impressão ou para apresentação digital no local do evento.

O clique aciona o download do ingresso, que geralmente contém o QR Code/código de barras para validação na entrada.



![img_19.png](img_19.png)

## 6.4. Telas do processo 4 - Avaliação ao vivo

A seção "Ao Vivo Agora" é um recurso de alto engajamento. Seu design foca na urgência e relevância do momento. Ela cumpre o objetivo de transformar o Evenza em uma plataforma que não apenas vende ingressos, mas também facilita a interação e coleta de dados em tempo real durante a execução do evento, agregando valor tanto para o Usuário Cliente (interação) quanto para o Usuário Organizador (métricas imediatas).

Título: "Ao Vivo Agora" (ou similar, como na imagem de exemplo que você forneceu).

Indicador de Status: Um pequeno ponto verde piscante  (ou outro indicador visual animado) sinaliza que a seção está ativa e que há conteúdo sendo atualizado em tempo real.

Os eventos atualmente em andamento são exibidos em cartões visuais (cards), semelhantes aos cartões de eventos normais, mas com um destaque especial:

Miniatura Visual: Imagem do evento (Ex: "INSTITUTO INHOTIM 2025").

Nome e Local: Título e endereço resumido.

Status "AO VIVO": Uma tag ou marcador em cor vibrante (ex: vermelho) com o texto "AO VIVO" é exibido no cartão.

Engajamento em Tempo Real: O clique em um cartão de evento "Ao Vivo" leva o Usuário Cliente para uma página específica de interação.

Acesso à Avaliação: Presume-se que, nessa página, o cliente possa participar da Avaliação ao Vivo, enviando feedback, notas ou comentários em tempo real sobre o evento. Isso é o que alimenta o KPI de "Média de Avaliação ao Vivo" exibido no Sumário Executivo.

![img_20.png](img_20.png)

A seção "Ao Vivo Agora" transcende a mera venda de ingressos, estabelecendo o Evenza como uma plataforma social de experiência em tempo real. A capacidade de Visualizar Comentários cria um senso de comunidade e validação imediata do evento, o que é crucial para o engajamento do Usuário Cliente. Para o Organizador, esta funcionalidade transforma o feedback subjetivo em dados concretos (Média de Avaliação ao Vivo), oferecendo uma métrica de sucesso imediata e valiosa. O design prioriza a fluidez da informação para garantir uma experiência de interação social dinâmica e contínua durante a execução do evento.

Título: "Ao Vivo Agora" (ou similar, como na imagem de exemplo que você forneceu).

Indicador de Status: Um pequeno ponto verde piscante (ou outro indicador visual animado) sinaliza que a seção está ativa e que há conteúdo sendo atualizado em tempo real.

Os eventos atualmente em andamento são exibidos em cartões visuais (cards), semelhantes aos cartões de eventos normais, mas com um destaque especial:

Miniatura Visual: Imagem do evento (Ex: "INSTITUTO INHOTIM 2025").

Nome e Local: Título e endereço resumido.

Status "AO VIVO": Uma tag ou marcador em cor vibrante (ex: vermelho) com o texto "AO VIVO" é exibido no cartão.

Engajamento em Tempo Real: O clique em um cartão de evento "Ao Vivo" leva o Usuário Cliente para uma página específica de interação.

Acesso à Avaliação e Envio de Feedback: Nesta página, o cliente pode participar da Avaliação ao Vivo, enviando notas e comentários sobre o evento.

Visualizar Comentários de Outros Usuários: A página exibe um feed de comentários em tempo real, onde o usuário pode ver as postagens de outros participantes, incluindo:

Nome do Usuário e Data: Identificação e registro temporal do comentário (Ex: "João Prado Campos 23/11/2025").

Conteúdo do Comentário: A mensagem enviada (Ex: "poxa que incrível").

Opção de Interação: Botão "Responder" ou "Ver X respostas"  para fomentar a conversação e a interação social entre os participantes, construindo uma comunidade em torno do evento.



![img_21.png](img_21.png)

A seção "Ao Vivo Agora" transcende a mera venda de ingressos, estabelecendo o Evenza como uma plataforma social de experiência em tempo real. A capacidade de Visualizar Comentários cria um senso de comunidade e validação imediata do evento, o que é crucial para o engajamento do Usuário Cliente. Para o Organizador, esta funcionalidade transforma o feedback subjetivo em dados concretos (Média de Avaliação ao Vivo), oferecendo uma métrica de sucesso imediata e valiosa. O design prioriza a fluidez da informação para garantir uma experiência de interação social dinâmica e contínua durante a execução do evento.

![img_22.png](img_22.png)

A seção "Ao Vivo Agora" transcende a mera venda de ingressos, estabelecendo o Evenza como uma plataforma social de experiência em tempo real. A capacidade de Visualizar Comentários cria um senso de comunidade e validação imediata do evento, o que é crucial para o engajamento do Usuário Cliente. Para o Organizador, esta funcionalidade transforma o feedback subjetivo em dados concretos (Média de Avaliação ao Vivo), oferecendo uma métrica de sucesso imediata e valiosa. O design prioriza a fluidez da informação para garantir uma experiência de interação social dinâmica e contínua durante a execução do evento.

![img_23.png](img_23.png)

A funcionalidade "Ao Vivo Agora" é essencial para a experiência social em tempo real do Evenza. Ao permitir a visualização e a resposta a comentários, a plataforma estimula o engajamento e a criação de uma comunidade em torno do evento. Estrategicamente, esta seção cumpre o objetivo de coletar dados concretos (Média de Avaliação ao Vivo), oferecendo ao Usuário Organizador métricas de desempenho imediatas e valiosas sobre o sucesso do seu evento. O foco é a interatividade dinâmica do cliente.

![img_24.png](img_24.png)
