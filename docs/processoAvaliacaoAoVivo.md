### 3.3.4 Processo 4 – Avaliação ao Vivo

Um dos diferencias da nossa aplicação, a avaliação ao vivo tem como objetivo tornar a experiência do usuário mais interativa. Funcionará da seguinte forma, a partir do momento que o evento começar (baseado no seu horário cadastrado), será disponibilizada uma aba de comentários para que os usuários que já estiverem no evento ou tenham vontade de ir, possam trocar informações sobre o evento, seja o estado atual dele ou suas expectativas para tal.

![Exemplo de um Modelo BPMN do PROCESSO 4](images/BPMNAvaliacaoAoVivo.png)


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 4. 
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

**Atividade Visualizar Todos Eventos**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoTelaPaginaInicial.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Barra de Pesquisa] | [Caixa de texto]  |                |                   |
| [Imagem do Evento]| [Imagem ] | ---               |
|[Status Do Evento] | [Caixa De Texto]                           | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Botão Ingressos] | Página Meus Ingressos  | (default/cancel/  ) |
| [Botão de Mostrar Mapa] | Página de Mapa                   |                                |
| [Botão Meu Perfil] | Página Meu Perfil  | (default/cancel/  ) |
| [Botão Icone svg] | Página de Eventos filtrados  | (default/cancel/  ) |
| Botão Ao Vivo | Página de Eventos ao Vivo  | (default/cancel/  ) |



**Atividade Visualizar Eventos ao Vivo**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/telaEventosAoVivo.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do Evento] |  [Caixa de Texto]                |                |                   |
| [Barra de Pesquisa] | [Caixa de texto]  |                |                   |
| [Card Evento]                 | [Área de texto]                 |                |                   |
| [Icone SVG]                 | [Caixa de texto ]                 |                |                   |
| [Local ]               |    [Caixa de texto]            |                |                   |
| [Estado ]               |     [Caixa de Texto]             |                |                   |




| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |
| [Botão Ingressos] | Página Meus Ingressos  | (default/cancel/  ) |
| [Botão de Mostrar Mapa] | Página de Mapa                   |                                |
| [Botão Meu Perfil] | Página Meu Perfil  | (default/cancel/  ) |
| [Botão Icone svg] | Página de Eventos filtrados  | (default/cancel/  ) |


**Atividade Visualizar Comentários de um Evento**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoVerCometários.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
| [Nome do Evento] |  [Caixa de Texto]                |                |                   |
| [Banner Evento]                 | [ Imagem ]                 |                |                   |
| [Qualificacao do Evento] |  [Caixa de Texto]                |                |                   |
| [Estado do Evento] |  [Caixa de Texto]                |                |                   |
| [Municipio do Evento] |  [Caixa de Texto]                |                |                   |
| [Disponibilidade do Evento] |  [Caixa de Texto]                |                |                   |
| [Nome do ususario]| [caixa de texto] |                |                   |
| [tempo da mensagem]|[caixa de texto]|                |                   |
|  [ Mensagem enviada]   | [area de texto] | ---            | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Botão Responder]    |    [Atividade de responder]    | (default/cancel/  ) |
|  [Botao de 3 pontos] |   [Pop-up de editar/excluir comentario]    |                   |
| [Botao de enviar]   | [Atividade de enviar mensagem]  | ---               |



**Atividade Escrever um Comentário**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoVerCometários.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
| [Nome do Evento] |  [Caixa de Texto]                |                |                   |
| [Banner Evento]                 | [ Imagem ]                 |                |                   |
| [Qualificacao do Evento] |  [Caixa de Texto]                |                |                   |
| [Estado do Evento] |  [Caixa de Texto]                |                |                   |
| [Municipio do Evento] |  [Caixa de Texto]                |                |                   |
| [Disponibilidade do Evento] |  [Caixa de Texto]                |                |                   |
| [Nome do ususario]| [caixa de texto] |                |                   |
| [tempo da mensagem]|[caixa de texto]|                |                   |
|  [ Mensagem enviada]   | [area de texto] | ---            | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Botão Responder]    |    [Atividade de responder]    | (default/cancel/  ) |
|  [Botao de 3 pontos] |   [Pop-upgit add  de editar/excluir comentario]    |                   |
| [Botao de enviar]   | [Atividade de enviar mensagem]  | ---               |

**Atividade Responder um Comentário**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoResponderComentario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do ususario]| [caixa de texto] |                |                   |
| [tempo da mensagem]|[caixa de texto]|                |                   |
|  [ Mensagem]   | [area de texto] | ---            | ---               |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Botão de responder] | [responder comentario]           | (default/cancel/  ) |
|                     |                                |                   |

**Atividade Editar um Comentário**

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoExcluirEditarComentario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do ususario]| [caixa de texto]   |                |                   |
| [Tempo da mensagem]|[caixa de texto]|                |                   |
| [ Mensagem ]     | [area de texto] | ---            | ---           |                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
|[Botao de Editar Comentario]| [editar comentario]  | (default/cancel/  ) |
| [Botao de excluir comentario] | [Pagina de excluir comentario]  |     a         |

**Atividade Deletar um Comentário**

<!-- Colocar print do Pop Up -->

![Exemplo de um Modelo BPMN do PROCESSO 4](images/PrototipoExcluirComentario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Excluir Comentario]   | [Exclui o seu comentario ] | (default/cancel/  ) |
| [Botão de Sair(X) ]    | [] Sai do pop-up de excluir de excluir comentario] |                   |
