## 5. Indicadores de desempenho

| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| :--- | :--- | :--- | :--- | :--- |
| Taxa de Ocupação do Evento | Medir a popularidade e a eficácia das vendas de um evento específico. | Mede o percentual de ingressos vendidos em relação ao total disponibilizado para um evento. | Tabela `Ingresso`, Tabela `Item_Compra` | `(SUM(Item_Compra.quant_item) / SUM(Ingresso.quant_disp_ingr)) * 100` (por evento) |
| Ticket Médio (Valor por Compra) | Entender o valor médio gasto por transação na plataforma. | Mede o valor total de receita dividido pelo número total de compras individuais. | Tabela `Compra` | `SUM(Compra.valor_tot_compra) / COUNT(Compra.id_compra)` |
| Taxa de Conversão de Usuários | Medir a eficácia da plataforma em converter usuários cadastrados em clientes pagantes. | Percentual de usuários únicos que realizaram pelo menos uma compra em relação ao total de usuários cadastrados. | Tabela `Usuario`, Tabela `Compra` | `(COUNT(DISTINCT Compra.id_user) / COUNT(Usuario.id_user)) * 100` |
