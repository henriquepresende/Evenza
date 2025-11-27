## 5. Indicadores de desempenho

| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| :--- | :--- | :--- | :--- | :--- |
| **Distribuição de Vendas por Tipo** | Identificar a preferência do público por categorias de ingresso (ex: VIP, Pista, Meia). | Total de ingressos vendidos segmentado por cada tipo de ingresso cadastrado no evento. | Tabela `Ingresso`, Tabela `Item_Compra` | `SUM(Item_Compra.quant_item)` agrupado por `Ingresso.nome_ingr` |
| **Evolução Diária de Vendas** | Monitorar o ritmo de vendas para identificar picos, tendências de alta/baixa e a eficácia de lançamentos. | Quantidade total de ingressos vendidos contabilizados dia a dia. | Tabela `Compra`, Tabela `Item_Compra` | `SUM(Item_Compra.quant_item)` agrupado por `Compra.data_compra` |
| **Evolução Diária de Visualizações** | Medir o engajamento e o interesse prévio do público na página do evento ao longo do tempo. | Quantidade de visualizações (acessos) registradas na página do evento agrupadas por data. | Tabela `Visualizacao_Diaria_Evento` | `SUM(contagem)` agrupado por `data` |
