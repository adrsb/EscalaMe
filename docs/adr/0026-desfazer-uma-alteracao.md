# Desfazer uma alteração pelo Histórico

Pedido de Adrian em 22/12/2026. Continua a ADR 0022 (só Analisar na lista) e a 0024 (Histórico em gaveta).

- **Analisar em cada mudança de plantão.** A linha do Histórico diz até quando dá para desfazer; o botão abre a alteração por extenso: quem fez, motivo, o que o app conferiu, o que volta na escala e as horas antes e depois. Quando ainda dá, termina com **Desfazer alteração**.
- **Prazo.** Troca, retirada, cobertura e pedido aprovado: até 12h antes do primeiro plantão envolvido. As horas são configuráveis pelo escalante em Configurações › Pedidos e prazos › Desfazer alterações (0 a 72h) e valem por mês, como as outras (Adrian, 22/12). Depois do prazo, ainda dá para trocar na própria escala. Correção do dia (falta, atraso, saída antes): enquanto o mês está aberto.
- **Desfaz a ação inteira.** Uma troca de dois plantões volta nos dois dias. A função que mudou por antiguidade acompanha a troca e não se desfaz sozinha.
- **O que impede**: prazo encerrado, a mesma vaga mudou de novo depois (desfaz-se primeiro a mais recente) ou quem voltaria está afastado no dia. O resto (descanso, horas, vaga que reabre) avisa e pede confirmação.
- **Nada é apagado.** A linha original fica marcada como desfeita e entra uma linha nova, do tipo Reversão. Os militares são avisados e o documento oficial ganha nova versão.
- **O que veio da Caixa de entrada volta para ela**: o pedido ou a vaga aberta aparece de novo em Para decidir.
- Gerar, enviar prévia e divulgar não se desfazem por aqui: muda-se a escala ou gera-se de novo.
