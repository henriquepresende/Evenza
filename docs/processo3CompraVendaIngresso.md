### 3.3.3 Processo 3 – Compra/Venda ingressos

_Apresente aqui o nome e as oportunidades de melhoria para o processo 3. 
Em seguida, apresente o modelo do processo 3, descrito no padrão BPMN._

![BPMN Compra/Venda Ingressos](images/BPMNCompraVenda.png)


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 3. 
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

**Atividade Visualizar Vendas**

![BPMN Compra/Venda Ingressos](images/PrototipoSumarioExecutivo.png)

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Editar Evento | Início Atividade Editar Evento  | (default/cancel/  ) |
| Excluir Evento | Início Atividade Excluir evento   |                   |                |

**Atividade Visualizar Evento**

![BPMN Compra/Venda Ingressos](images/detalhesEvento.png)

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |
| [Ver no Mapa]        | Atividade abrir Google Maps     | default           |
| [Fale com o suporte]    | Atividade ligar para o suporte  | default           |
| [Politica de cancelamento]   | Atividade termos de cancelamento  | default           |
| [Politica de edição de participante] | Atividade de instrução a edição do participante | default |                |

**Atividade Selecionar Ingressos**

![BPMN Compra/Venda Ingressos](images/detalhesEvento.png)

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |
| [Ver no Mapa]        | Atividade abrir Google Maps     | default           |
| [Fale com o suporte]    | Atividade ligar para o suporte  | default           |
| [Politica de cancelamento]   | Atividade termos de cancelamento  | default           |
| [Politica de edição de participante] | Atividade de instrução a edição do participante | default |                |

**Atividade Confirmar Carrinho**

![BPMN Compra/Venda Ingressos](images/PrototipoCarrinho.png)

![BPMN Compra/Venda Ingressos](images/PrototipoCarrinho2.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Atividade Confirmar Dados**

![BPMN Compra/Venda Ingressos](images/PrototipoConfirmarDados.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Atividade Realizar Pagamento**

![BPMN Compra/Venda Ingressos](images/PrototipoTelaPagamentoPIX.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |

**Atividade Fazer Download**

![BPMN Compra/Venda Ingressos](images/PrototipoDownloadIngresso.png)

| Nome do botão/link             | Destino                                                    | Tipo             |
| ------------------------------ | ---------------------------------------------------------- | ---------------- |
| Enviar por e-mail         | Aciona processo de envio do ingresso por e-mail cadastrado | default          |
| Baixar ingresso (PDF)      | Faz download do ingresso em formato PDF                    | default          |
| Voltar para Minhas Compras | Redireciona para a página “Minhas Compras”                 | cancel/navegação |


**Visualizar Meus Ingressos**

![Atividade: Visualizar Sumário Executivo](images/PrototipoTelaMeusIngressos.png)


| Campo          | Tipo   | Restrições principais             |**Valor default** |
| -------------- | ------ | --------------------------------- |------------------|
| Imagem         | Imagem | `.png/.jpg/.jpeg`, máx. 5 MB      | Placeholder genérico|
| Nome           | Texto  | Obrigatório, até 100 caracteres   |                  | 
| Data           | Data   | Obrigatório, formato `dd/mm/yyyy` |                  | 
| Card do evento | Card   |  Exibe detalhes do evento         |                  |

| Comando        | Destino            |**Tipo**          |
| -------------- | ------------------ |------------------|
| Card do evento | Página de detalhes |  default/link    |
| Botão Download | Baixa pdf do Ingresso |               |


