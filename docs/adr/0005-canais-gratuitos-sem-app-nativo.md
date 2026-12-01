# 0005 - App instalável (PWA), avisos web e WhatsApp por mensagem pronta

Para manter a ADR 0001 (custo zero), a v1 não tem aplicativo nativo (fica para a v2, ADR 0003) nem envio automático pela API do WhatsApp, que são pagos (conta de desenvolvedor da Apple e cobrança por conversa da Meta). No lugar: o app web é instalável na tela inicial (PWA), envia notificações web mesmo fechado, funciona sem internet para consultar a escala e os próximos plantões, e guarda numa fila a passagem de serviço e o cumprimento feitos sem sinal, enviando quando a conexão volta. O WhatsApp segue com mensagem pronta e um lembrete ao escalante na hora configurada.

## Consequências

- A fila sem sinal exige tratar conflito na sincronização: vale o registro com horário real mais antigo, e o conflito fica no histórico.
- No iPhone, notificações web só funcionam com o app instalado na tela inicial; o primeiro acesso precisa ensinar isso.
