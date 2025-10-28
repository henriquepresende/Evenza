### 3.3.1 Processo 1 – Gestão de Usuário

Nosso primeiro processo será a gestão de usuários. Contará com telas de Login, Cadastro, Vizualização, Alteração de dados e Exclusão do usuário. Projetamos tornar a experiência mais intuitiva possível para, facilitar a experiência do usuário.

![BPMN processo 1: Gestão de Usuário](images/BPMNGestaoUsuarios.png "Modelo BPMN do Processo Gestão de Usuário.")

#### Detalhamento das atividades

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

**Cadastrar Usuário**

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
| foto            | Imagem   |         |           |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| excluir              | Atividade de exclusão de usuário | default         |

**Excluir Usuário**

![Protótipo de Tela Excluir Usuario](images/PrototipoTelaExcluirConta.png)

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Excluir              | Atividade de exclusão de usuário | default         |
| Sair                 | Atividade de voltar a tela  de usuário | default         |

**Editar Dados do Usuário**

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
| imagem          | Imagem   |        |                |



| **Comandos**         |  **Destino**                  | **Tipo** |
| ---                  | ---                            | ---               |
| Salvar               | Atividade de salvar dados              | default           |
| Upload de imagem               | Salva imagem no BD (64base)              | default           |


**Alterar Senha**

![Protótipo de Tela "Consultar Usuário](images/PrototipoAlterarSenha.png)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| senha atual        | Caixa de texto   | minimo 8 caracteres     |                   |
| nova senha         | Caixa de Texto   |minimo 8 caracteres |                 |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Salvar              | Salvar alteração no banco de dados | default         |
