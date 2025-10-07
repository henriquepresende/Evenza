### 3.3.3 Processo 3 – Compra/Venda ingressos

No processo de compra e venda de ingressos, projetamos um sistema para que ele seja o mais intuitivo e transparente possível. Nosso objetivo é tornar a experiência mais fácil para o usuário, com poucas etapas necessárias, diferente de algumas plataformas do ramo que têm muita burocracia exigem diversas informações e confirmações do usuário. 

![BPMN Compra/Venda Ingressos](images/BPMNCompraVenda.png)


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 3. 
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

*Atividade Visualizar Evento*

![BPMN Compra/Venda Ingressos](images/detalhesEvento.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| [Detalhes Do Evento]| [Area de texto]  |                |                   |
| [Valor do ingresso]   |        [Numero ]          |                |                   |
| [Localização do Evento]   |        [Caixa de Texto ]          |                |                   |
| [Data do evento]   |        [data ]          |                |                   |
| [Hora do evento]   |        [hora ]          |                |                   |
| [Tipo do ingresso]   |        [caixa de texto ]          |                |                   |
| [Banner do evento]   |        [Imagem ]          |                |                   |
| [Nome do evento]   |        [Caixa de texto ]          |                |                   |
| [Dia da semana do evento]   |        [Caixa de texto ]          |                |                   |


| *Comandos*         |  *Destino*                   | *Tipo* |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |
| [Ver no Mapa]        | Atividade abrir Google Maps     | default           |


*Atividade Selecionar Ingressos*

![BPMN Compra/Venda Ingressos](images/detalhesEvento.png)

| *Comandos*         |  *Destino*                   | *Tipo* |
| ---                  | ---                            | ---               |
| [Adicionar Ingresso]   | Atividade de adicionar ingresso | ---               |
| [Excluir Ingresso]   | Atividade de excluir ingresso | ---               |
| [Comprar Ingresso]   | Atividade comprar ingresso      | default           |
| [Ver no Mapa]        | Atividade abrir Google Maps     | default           |


*Atividade Confirmar Carrinho*

![BPMN Compra/Venda Ingressos](images/PrototipoCarrinho.png)

![BPMN Compra/Venda Ingressos](images/PrototipoCarrinho2.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Titulo logado        |  Caixa de Texto               |             |                   |
| Titulo evento         |  Caixa de Texto               |             |                   |
| Imagem evento         |  Imagem               |             |                   |
| Estado Disponivel        |  Caixa de Texto               |             |                   |
| Subtotal Compra             |  Caixa de Texto               |             |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
<<<<<<< HEAD
| Finalizar Pedido | Atividade de Finalizar o Pedido  | (default/cancel/  ) |
| Adicionar mais unidades do produto   | Atividade de acrescentar produto|  (default/cancel/   )              |
| Retirar unidades do produto | Atividade de retirar um produto  | (default/cancel/  ) |
| Excluir  | Atividade de excluir o Pedido  | (default/cancel/  ) |
| Salvar para mais tarde | Atividade de Salvar para mais tarde | (default/cancel/  ) |
| Compartilhar  | Atividade de Compartilhar o Pedido  | (default/cancel/  ) |
| Finalizar Compra | Atividade de Finalizar a Compra | (default/cancel/  ) |
| Continuar Comprando | Atividade de Continuar Comprando  | (default/cancel/  ) |
=======
| [Finalizar Pedido] | Atividade de Finalizar o Pedido  | (default/cancel/  ) |
| [Adicionar mais unidades do produto]                    | Atividade de acrescentar produto                               |  (default/cancel/   )              |
| [Retirar unidades do produto] | Atividade de retirar um produto  | (default/cancel/  ) |
| [Excluir ] | Atividade de excluir o Pedido  | (default/cancel/  ) |
| [Salvar para mais tarde] | Atividade de Salvar para mais tarde | (default/cancel/  ) |
| [Compartilhar ] | Atividade de Compartilhar o Pedido  | (default/cancel/  ) |
| [Finalizar Compra] | Atividade de Finalizar a Compra | (default/cancel/  ) |
| [Continuar Comprando] | Atividade de Continuar Comprando  | (default/cancel/  ) |
| [Confirmar carrinho]    |[Confirmação de carrinho e avanço para pagamento]| ---        |
| [Selecionar Ingresso]| [Atividade de selecionar ingersso]                           | ---               |
>>>>>>> develop





*Atividade Confirmar Dados*

![BPMN Compra/Venda Ingressos](images/PrototipoConfirmarDados.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Valor do Ingresso | Número  |                |                   |
| Valor Total |  Número  |                |                   |
| Nome completo |  Caixa de texto  |                |                   |
| E-mail |  Caixa de Texto  |                |                   |
| CPF |  Caixa de Texto  |                |                   |

| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Ir para o Pagamento | Início atividade Realizar Pagamento  |                |                   |

*Atividade Realizar Pagamento*

![BPMN Compra/Venda Ingressos](images/PrototipoTelaPagamentoPIX.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| [QR code     ] | [Imagem ]  |                |                   |



| *Comandos*         |  *Destino*                   | *Tipo*          |
| ---                  | ---                            | ---               |
| Copiar e colar chave | Tranferir um codigo para area de transferencia  | (default/cancel/  ) |
| Confirmar Compra     |  Conclusão Atividade Realizar Pagamento  |                   |

*Atividade Fazer Download*

![BPMN Compra/Venda Ingressos](images/PrototipoDownloadIngresso.png)

| *Campo*       | *Tipo*         | *Restrições* | *Valor default* |
| ---             | ---              | ---            | ---               |
| Nome Do Evento | Area de texto  |                |                   |
| Data do Evento   |        Data           |                |                   |
| Localização do Evento   |        Caixa de Texto           |                |                   |

| Comandos            | Destino                                                    | Tipo             |
| ------------------------------ | ---------------------------------------------------------- | ---------------- |
| Enviar por e-mail         | Aciona processo de envio do ingresso por e-mail cadastrado | default          |
| Baixar ingresso (PDF)      | Faz download do ingresso em formato PDF                    | default          |
| Voltar para Minhas Compras | Redireciona para a página “Minhas Compras”                 | cancel/navegação |


*Visualizar Meus Ingressos*

![Atividade: Visualizar Sumário Executivo](images/PrototipoTelaMeusIngressos.png)


| Campo          | Tipo   | Restrições principais             |*Valor default* |
| -------------- | ------ | --------------------------------- |------------------|
| Imagem         | Imagem | .png/.jpg/.jpeg, máx. 5 MB      | Placeholder genérico|
| Nome           | Texto  | Obrigatório, até 100 caracteres   |                  | 
| Data           | Data   | Obrigatório, formato dd/mm/yyyy |                  | 
| Card do evento | Card   |  Exibe detalhes do evento         |                  |

| Comando        | Destino            |*Tipo*          |
| -------------- | ------------------ |------------------|
| Card do evento | Página de detalhes |  default/link    |
| Botão Download | Baixa pdf do Ingresso |               |


