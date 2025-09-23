### 3.3.2 Processo 2 – Gestão de Eventos

Queremos tornar a experiência do usuário bastante intuitiva, tornando o processo bastante eficiente. Tanto para o usuário como consumidor simples, quanro para o usuário que anunciará seus eventos, o objetivo é ter um processo bem simplificado para conseguirmos alcançar o máximo de pessoas possível.

![BPMN processo 1: Gestão de Eventos](images/BPMNGestaodeEventos.png "Modelo BPMN do Processo Gestão de Eventos.")

#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 2. 
Devem estar relacionadas com o modelo de processo apresentado anteriormente._

_Os tipos de dados a serem utilizados são:_

_* **Área de texto** - campo texto de múltiplas linhas_

_* **Caixa de texto** - campo texto de uma linha_

_* **Número** - campo numérico_

_* **Data** - campo do tipo data (dd-mm-aaaa)_

_* **Hora** - campo do tipo hora (hh:mm:ss)_

_* **Data e Hora** - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* **Imagem** - campo contendo uma imagem_

_* **Seleção única** - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)_

_* **Seleção múltipla** - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)_

_* **Arquivo** - campo de upload de documento_

_* **Link** - campo que armazena uma URL_

_* **Tabela** - campo formado por uma matriz de valores_

**Visualizar Próximos Eventos**

![Atividade: Visualizar Próximos Eventos](images/PrototipoTelaPaginaInicial.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Barra de Pesquisa] | [Caixa de texto]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Botão Ingressos] | Página Meus Ingressos  | (default/cancel/  ) |
| [Botão de Mostrar Mapa] | Página de Mapa                   |                                |
| [Botão Meu Perfil] | Página Meu Perfil  | (default/cancel/  ) |
| [Botão Icone svg] | Página de Eventos filtrados  | (default/cancel/  ) |
| [Botão Card] | Página de Descrição do Evento  | (default/cancel/  ) |


**Detalhes do Evento**

![Protipo da tela "Detalhes do evento"](images/detalhesEvento.png)

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |
| [Ver no Mapa]        | Atividade abrir Google Maps     | default           |
| [Fale com o suporte]    | Atividade ligar para o suporte  | default           |
| [Politica de cancelamento]   | Atividade termos de cancelamento  | default           |
| [Politica de edição de participante] | Atividade de instrução a edição do participante | default |

**Visualizar Todos os Eventos**

![Atividade: isualizar Todos os Eventos](images/BuscarEventos.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Buscar] | [Texto]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Filtrar] | Abre pop-up de opcoes de filtros  | (default  ) |
|                      |                                |                   |

**Visualizar seus Eventos**

![Atividade: Visualizar seus Eventos](images/PrototipoTelaMeusEventos.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Visualizar Sumário Executivo**

![Atividade: Visualizar Sumário Executivo](images/PrototipoSumarioExecutivo.png)


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Editar Evento | Início Atividade Editar Evento  | (default/cancel/  ) |
| Excluir Evento | Início Atividade Excluir evento   |                   |

**Editar Evento**

![Atividade: Editar Evento](images/PrototipoCriarEvento.png)


| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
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
| Data Início | Data  |                |                   |
| Horário Início | Hora  |                |                   |
| Data Fim | Data  |                |                   |
| Horário Fim | Hora  |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| + Ingresso | Adicionar Ingresso  | (default/cancel/  ) |
|   Salvar       |  Conclusão atividade criar evento      |                   |

**Excluir Evento**

![Atividade: Excluir Evento](images/PrototipoExcluirEvento.png)

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Excluir              | Atividade de exclusão de evento | default         |
| Sair                 | Voltar a tela de sumário executivo | default         |

**Criar Novo Evento**

![Atividade: Criar Novo Evento](images/PrototipoCriarEvento.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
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
| Data Início | Data  |                |                   |
| Horário Início | Hora  |                |                   |
| Data Fim | Data  |                |                   |
| Horário Fim | Hora  |                |                   |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| + Ingresso | Adicionar Ingresso  | (default/cancel/  ) |
|   Salvar       |  Conclusão atividade criar evento      |                   |


**Atividade Criar Ingresso**

![BPMN Compra/Venda Ingressos](images/PrototipoTelaCriarIngresso.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
| ***Exemplo:***  |                  |                |                   |
| login           | Caixa de Texto   | formato de e-mail |                |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel  ) |
| ***Exemplo:***       |                                |                   |
| entrar               | Fim do Processo 1              | default           |
| cadastrar            | Início do proceso de cadastro  |                   |


**Atividade Excluir Ingresso**

![BPMN Compra/Venda Ingressos](images/PrototipoExcluirIngresso.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Atividade Editar Ingresso**

![BPMN Compra/Venda Ingressos](images/PrototipoTelaCriarIngresso.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Atividade Visualizar Ingresso**

![BPMN Compra/Venda Ingressos](images/PrototipoCriarEvento.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |
