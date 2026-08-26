Esse e um geral onde tem direcionamento para sub processo, o Valor do comitê nível2 esta separado por grupo de produto.

Grupo de produto Setor Construção Civil - Sempre vai independentemente do valor.

Grupo de produto Setor Setor Fintechs e Empresas de Pagamento - Somente valores acima de R$ 500.000.00

Demais grupos não tem comitê nivel2, fica apenas no comitê nível 1, que é o analista e gerencia.


Subprocesso OCR, nesse subprocesso inclui a leitura do documento e preenchimento automático dos campos, coloquei uma validação automática (agente) para determinar se 80% dos campos existentes estão preenchido, caso contrario pede a digitação novamente dos documentos, se atendeu a expectativa envia para o analista junior realizar as validações finais.


Subprocesso consultas externas, nesse subprocesso não utilizei paralelismos das consultas por causa dos custos, a consulta e feita via API, a analise do retorno via (agente), somente realizamos a próxima consulta quando no retorno da analise for aprovado, com isso ganhamos agilidade nas consulta, agilidade na analise e redução de custo.

Subprocesso negociação,  nesse subprocesso vamos realizar as simulações do empréstimos/financiamento, consultas os dados cadastrais e consultas as bases internas (restrições lista de lavagem de dinheiro, lista de CPF / CNPJ com suspeita de fraude) e caso aprovado nesse primeiro filtro damos continuidade a captura/atualização dos demais dados, com isso reduzimos os custos pois utilizamos as bases internas para uma primeira analise.