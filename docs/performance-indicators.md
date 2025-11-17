## 5. Indicadores de desempenho

_Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. Atenção: as informações necessárias para gerar os indicadores devem estar contempladas no modelo relacional. Defina no mínimo 3 indicadores de desempenho._

_Usar o seguinte modelo:_

| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| :--- | :--- | :--- | :--- | :--- |
| Taxa de Ocupação do Evento | Medir a popularidade e a eficácia das vendas de um evento específico. | Mede o percentual de ingressos vendidos em relação ao total disponibilizado para um evento. | Tabela `Ingresso`, Tabela `Item_Compra` | `(SUM(Item_Compra.quant_item) / SUM(Ingresso.quant_disp_ingr)) * 100` (por evento) |
| Ticket Médio (Valor por Compra) | Entender o valor médio gasto por transação na plataforma. | Mede o valor total de receita dividido pelo número total de compras individuais. | Tabela `Compra` | `SUM(Compra.valor_tot_compra) / COUNT(Compra.id_compra)` |
| Taxa de Conversão de Usuários | Medir a eficácia da plataforma em converter usuários cadastrados em clientes pagantes. | Percentual de usuários únicos que realizaram pelo menos uma compra em relação ao total de usuários cadastrados. | Tabela `Usuario`, Tabela `Compra` | `(COUNT(DISTINCT Compra.id_user) / COUNT(Usuario.id_user)) * 100` |

_Obs.: todas as informações para gerar os indicadores devem estar no modelo relacional._
