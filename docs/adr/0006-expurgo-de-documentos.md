# 0006 - Expurgo de documentos anexos, sem apagar eventos

Ajusta a ADR 0002. Os eventos do histórico continuam imutáveis, mas o arquivo anexo de documentos sensíveis (atestados, laudos) é expurgado depois do prazo de guarda da unidade (padrão 5 anos), porque a LGPD pede guardar dado de saúde só pelo tempo necessário. O evento continua existindo e passa a dizer "documento expurgado em <data>". Só escalante e comandante da unidade veem o arquivo e o CID enquanto ele existe; os demais veem apenas "afastado".
