### 3.3.1 Processo 1 – Gestão de Usuário

Nosso primeiro processo será a gestão de usuários. Contará com telas de Login, Cadastro, Vizualização, Alteração de dados e Exclusão do usuário. Projetamos tornar a experiência mais intuitiva possível para, facilitar a experiência do usuário.

![BPMN processo 1: Gestão de Usuário](images/BPMNGestaoUsuarios.jpeg "Modelo BPMN do Processo Gestão de Usuário.")

#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 1. 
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


**Fazer Login**

![Protótipo de Tela "Login de Usuário"](images/PrototipoTelaLogin.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| email           | Caixa de Texto   | formato de e-mail |                |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| entrar               | Fim da atividadde              | default           |
| aqui                 | Início da atividade de cadastro|                   |

**Fazer Cadastro**

![Protótipo de Tela "Cadastro de Usuário"](images/prototipoTelaCadastro.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| nome           | Caixa de Texto   | texto comum |                |
| cpf          | Caixa de Texto   | formato de cpf |           |
| email           | Caixa de Texto   | formato de e-mail |                |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |
| sexo           | Caixa de Texto   | texto comum |                |
| data de nascimento           | Caixa de Texto   | formato de data |           |
| telefone           | Caixa de Texto   | formato de telefone |                |

| **Comandos**         |  **Destino**                  | **Tipo** |
| ---                  | ---                            | ---               |
| entrar               | Fim da atividadde              | default           |

**Consultar Usuário**

![Protótipo de Tela "Consultar Usuário](images/PrototipoTelaConsultarUsuario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| nome            | Caixa de texto   |texto comum     |                   |
| email           | Caixa de Texto   |formato de e-mail |                 |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| excluir              | Atividade de exclusão de usuário | default         |

**Excluir Usuário**

![Protótipo de Tela Excluir Usuario](images/PrototipoTelaExcluirConta.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| Excluir         | Botão            |                |                   |
| Sair            | Botão            |                |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Excluir              | Atividade de exclusão de usuário | default         |
| Sair                 | Atividade de voltar a tela  de usuário | default         |

**Alterar Dados**

![Protótipo de Tela "Alterar dados do Usuário"](images/PrototipoTelaAlterarDadosUsuario.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| nome           | Caixa de Texto   | texto comum |                |
| cpf          | Caixa de Texto   | formato de cpf |           |
| email           | Caixa de Texto   | formato de e-mail |               |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |
| sexo           | Caixa de Texto   | texto comum |                |
| data de nascimento           | Caixa de Texto   | formato de data |           |
| telefone           | Caixa de Texto   | formato de telefone |                |
| Endereco          | Caixa de Texto   | formato de endereco |                |
| Bairro          | Caixa de Texto   | formato de bairro |                |
| Numero         | Caixa de Texto   | texto comum |                |
| Complemento          | Caixa de Texto   | texto comum |                |
| cep          | Caixa de Texto   | formato de cep |                |



| **Comandos**         |  **Destino**                  | **Tipo** |
| ---                  | ---                            | ---               |
| Salvar               | Atividade de salvar dados              | default           |
