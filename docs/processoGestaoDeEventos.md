### 3.3.2 Processo 2 – Gestão de Eventos

Queremos tornar a experiência do usuário bastante intuitiva, tornando o processo bastante eficiente. Tanto para o usuário como consumidor simples, quanro para o usuário que anunciará seus eventos, o objetivo é ter um processo bem simplificado para conseguirmos alcançar o máximo de pessoas possível.

![BPMN processo 1: Gestão de Eventos](images/BPMNGestaodeEventos.png "Modelo BPMN do Processo Gestão de Eventos.")

#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 2. 
Devem estar relacionadas com o modelo de processo apresentado anteriormente._

Os tipos de dados a serem utilizados são:

_* *Área de texto* - campo texto de múltiplas linhas_

_* *Caixa de texto* - campo texto de uma linha_

_* *Número* - campo numérico_

_* *Data* - campo do tipo data (dd-mm-aaaa)_

_* *Hora* - campo do tipo hora (hh:mm:ss)_

_* *Data e Hora* - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* *Imagem* - campo contendo uma imagem_

_* *Seleção única* - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)_

_* *Seleção múltipla* - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)_

_* *Arquivo* - campo de upload de documento_

_* *Link* - campo que armazena uma URL_

_* *Tabela* - campo formado por uma matriz de valores_

**Visualizar Próximos Eventos**

![Atividade: Visualizar Próximos Eventos](images/PrototipoTelaPaginaInicial.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Barra de Pesquisa | Caixa de texto  |                |                   |
| Imagem Carrosel Principal     | Imagem                 |                |                   |
| Titulo do carrosel     | Caixa de texto                 |                |                   |
| Localização     | Caixa de texto                 |                |                   |
| Data e hora    | Caixa de texto             |                |                   |
| Nome evento carrosel secundário    | Caixa de texto             |                |                   |
| Data e Hora carrosel secundário    | Caixa de texto             |                |                   |
| Localização carrosel secundário    | Caixa de texto             |                |                   |
| Imagem Carrosel Segundario    | Imagem                 |                |                   |



| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Botão de Imagem | Página do evento selecionado  | (default/cancel/  ) |
| Botão Setinha pro lado | Passar pra próxima imagem  | (default/cancel/  ) |
| Botão Pesquisar | Página pesquisada  | (default/cancel/  ) |
| Botão Ingressos | Página Meus Ingressos  | (default/cancel/  ) |
| Botão de Mostrar Mapa | Página de Mapa                   |                                |
| Botão Meu Perfil | Página Meu Perfil  | (default/cancel/  ) |
| Botão de Mostrar Eventos Ao Vivo | Página Eventos Ao Vivo  | (default/cancel/  ) |
| Botão Icone svg Shows | Página de Eventos de Show  | (default/cancel/  ) |
| Botão Icone svg Teatros | Página de Eventos de Teatros  | (default/cancel/  ) |
| Botão Icone svg Stand Up | Página de Eventos de Stand Up  | (default/cancel/  ) |
| Botão Icone svg Passeios | Página de Eventos de Passeios  | (default/cancel/  ) |
| Botão Icone svg Esportes | Página de Eventos de Esportes  | (default/cancel/  ) |
| Botão Icone svg Palestras | Página de Eventos de Palestras  | (default/cancel/  ) |
| Botão Icone svg Descontos | Página de Eventos com Desconto  | (default/cancel/  ) |
| Botão Icone svg Cursos | Página de Eventos de Cursos  | (default/cancel/  ) |
| Botão Icone svg Online | Página de Eventos Online  | (default/cancel/  ) |
| Botão Icone svg Gastronomia | Página de Eventos de Gastronomia  | (default/cancel/  ) |
| Botão Imagem evento secundario | Página de Descrição do Evento  | (default/cancel/  ) |
| Botão Ver tudo | Página de todos os Eventos  | (default/cancel/  ) |
| Botão Setinha pro lado carrosel segundario| Passar pra próxima imagem  | (default/cancel/  ) |
| Botão de Imagem do carrosel segundario | Página do evento selecionado  | (default/cancel/  ) |







**Atividade Visualizar um Evento**

![Protipo da tela "Detalhes do evento"](images/detalhesEvento.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| [Detalhes Do Evento]| [Area de texto]  |                |                   |
| [Valor do ingresso]   |        [Numero ]          |                |                   |
| [Localização do Evento]   |        [Caixa de Texto ]          |                |                   |
| [Data do evento]   |        [data ]          |                |                   |
| [Hora do evento]   |        [hora ]          |                |                   |
| [Dia da semana]       | ´[caixa de texto]             | ---            | ---               |
| [Tipo do ingresso]   |        [caixa de texto ]          |                |                   |
| [Banner do evento]   |        [Imagem ]          |                |                   |
| [Nome do evento]   |        [Caixa de texto ]          |                |                   |


| *Comandos*         |  *Destino*                   | *Tipo* |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |


**Visualizar Todos os Eventos**

![Atividade: isualizar Todos os Eventos](images/BuscarEventos.png)

| Campo          | Tipo   | Restrições principais             |*Valor default* |
| -------------- | ------ | --------------------------------- |------------------|
| Imagem         | Imagem | .png/.jpg/.jpeg, máx. 5 MB      | Placeholder genérico|
| Nome           | Texto  | Obrigatório, até 100 caracteres   |                  | 
| Data           | Data   | Obrigatório, formato dd/mm/yyyy xx:zz |            |
| local           | Texto   | Obrigatório, até 150 caracteres |                  |


| Comando        | Destino            |*Tipo*          |
| -------------- | ------------------ |------------------|
| Botão de Filtro| Pop-up de opções para filtro |        |
| Botão Carregar mais| exibe mais cards de eventos |     |

*Visualizar seus Eventos*

![Atividade: Visualizar seus Eventos](images/PrototipoTelaMeusEventos.png)

| Campo          | Tipo   | Restrições principais             |*Valor default* |
| -------------- | ------ | --------------------------------- |------------------|
| Imagem         | Imagem | .png/.jpg/.jpeg, máx. 5 MB      | Placeholder genérico|
| Nome           | Texto  | Obrigatório, até 100 caracteres   |                  | 
| Data           | Data   | Obrigatório, formato dd/mm/yyyy |                  |
| Status         | Texto  | “Ativo” ou "Em Andamento"         | Ativo            | 


**Visualizar Sumário Executivo**

![Atividade: Visualizar Sumário Executivo](images/PrototipoSumarioExecutivo.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Título do Evento | Caixa de Texto  |                |                   |
| Data do Evento  |  Caixa de Texto   |                |                   |
| Endereço Evento  |  Caixa de Texto   |                |                   |
| Status do Evento  |  Caixa de Texto   |                |                   |
| Visualizações a página do Evento  |  Número   |                |                   |
| Total arrecadado pelo Evento  |  Número   |                |                   |
| Total a receber pelo Evento  |  Número   |                |                   |
| Gráfico de Vendas de Ingresso  |  Tabela   |                |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Editar Evento | Início Atividade Editar Evento  | (default/cancel/  ) |
| Excluir Evento | Início Atividade Excluir evento   |                   |

**Editar Evento**

![Atividade: Editar Evento](images/PrototipoCriarEvento.png)


| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Nome do Local | Caixa de Texto  |                |                   |
| CEP | Caixa de Texto  |                |                   |
| Endereço | Caixa de Texto  |                |                   |
| Número | Caixa de Texto  |                |                   |
| Complemento | Caixa de Texto  |                |                   |
| Bairro | Caixa de Texto  |                |                   |
| Cidade | Caixa de Texto  |                |                   |
| Estado | Seleção Única  |                |   Estado           |
| ---             | ---              | ---            | ---               |
| Nome do Evento | Caixa de Texto  |                |                   |
| Capa do Evento | Imagem  |                |                   |
| Categoria | Seleção Única  |                |                   |
| ---             | ---              | ---            | ---               |
| Descrição Evento | Área de Texto  |                |                   |
| ---             | ---              | ---            | ---               |
| Data Início | Data  |  presente ou futuro  |                   |
| Horário Início | Hora  | presente ou futuro  |                   |
| Data Fim | Data  | presente ou futuro  |                   |
| Horário Fim | Hora  |   presente ou futuro  |                   |


| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| + Ingresso | Adicionar Ingresso  | (default/cancel/  ) |
|   Salvar       |  Conclusão atividade criar evento      |                   |

*Excluir Evento*

![Atividade: Excluir Evento](images/PrototipoExcluirEvento.png)

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Excluir              | Atividade de exclusão de evento | default         |
| Sair                 | Voltar a tela de sumário executivo | default         |

*Criar Novo Evento*

![Atividade: Criar Novo Evento](images/PrototipoCriarEvento.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Nome do Local | Caixa de Texto  |                |                   |
| CEP | Caixa de Texto  |                |                   |
| Endereço | Caixa de Texto  |                |                   |
| Número | Caixa de Texto  |                |                   |
| Complemento | Caixa de Texto  |                |                   |
| Bairro | Caixa de Texto  |                |                   |
| Cidade | Caixa de Texto  |                |                   |
| Estado | Seleção Única  |                |   Estado           |
| ---             | ---              | ---            | ---               |
| Nome do Evento | Caixa de Texto  |                |                   |
| Capa do Evento | Imagem  |                |                   |
| Categoria | Seleção Única  |                |                   |
| ---             | ---              | ---            | ---               |
| Descrição Evento | Área de Texto  |                |                   |
| ---             | ---              | ---            | ---               |
| Data Início | Data  | presente ou futuro  |                   |
| Horário Início | Hora  |  presente ou futuro  |                   |
| Data Fim | Data  |  presente ou futuro   |                   |
| Horário Fim | Hora  |  presente ou futuro    |                   |


| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| + Ingresso | Adicionar Ingresso  | (default/cancel/  ) |
|   Salvar       |  Conclusão atividade criar evento      |                   |

*Atividade Criar Ingresso*

![BPMN Compra/Venda Ingressos](images/PrototipoTelaCriarIngresso.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Título ingresso | Caixa de Texto  |                |                   |
| Quantidade Ingressos | Numero   | maior que zero |                |
| Preço Ingresso | Numero   | maior que zero |                |
| Preço Ingresso mais taxa | Numero   |          |                |
| Data Início | Data   | presente ou futuro |                |
| Horário início | Hora   | presente ou futuro |                |
| Data Fim | Data   | presente ou futuro |                |
| Horário Fim | Hora   | presente ou futuro |                |

| *Comandos*         |  *Destino*                   | *Tipo* |
| ---                  | ---                            | ---               |
| Salvar Ingresso   | Fim processo criação ingresso   | default           |
| Cancelar            | Fim processo criar ingresso  |                   |


*Atividade Excluir Ingresso*

![BPMN Compra/Venda Ingressos](images/PrototipoExcluirIngresso.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Título ingresso | Caixa de texto  |                |                   |
| Quantidade Ingresso | Número |                |                   |
| Preço Ingresso | Número |                |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Excluir ingresso | Fim atividade excluir ingresso  | (default/cancel/  ) |

*Atividade Editar Ingresso*

![BPMN Compra/Venda Ingressos](images/PrototipoTelaCriarIngresso.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Título ingresso | Caixa de Texto  |                |                   |
| Quantidade Ingressos | Numero   | maior que zero |                |
| Preço Ingresso | Numero   | maior que zero |                |
| Preço Ingresso mais taxa | Numero   |          |                |
| Data Início | Data   | presente ou futuro |                |
| Horário início | Hora   | presente ou futuro |                |
| Data Fim | Data   | presente ou futuro |                |
| Horário Fim | Hora   | presente ou futuro |                |

| *Comandos*         |  *Destino*                   | *Tipo* |
| ---                  | ---                            | ---               |
| Salvar Ingresso   | Fim processo criação ingresso   | default           |
| Cancelar            | Fim processo criar ingresso  |                   |

*Atividade Visualizar Ingresso*

![BPMN Compra/Venda Ingressos](images/PrototipoCriarEvento.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Título ingresso | Caixa de texto  |                |                   |
| Quantidade Ingresso | Número |                |                   |
| Preço Ingresso | Número |                |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Excluir ingresso | Fim atividade excluir ingresso  | (default/cancel/  ) |

*Atividade Visualizar Mapa*

![BPMN Compra/Venda Ingressos](images/ProtitipoMapa.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Banner do evento | Imagem  |                |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Imagem do evento | Início atividade visualizar um evento  | (default/cancel/  ) |