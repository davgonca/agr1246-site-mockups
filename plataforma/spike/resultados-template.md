# Resultados do spike (Fase 0)

> Copia este ficheiro para `resultados.md`, preenche-o e envia-o. **Não coles emails reais nem identificadores de ficheiros.**

- **Feito por:** (nome ou cargo na Direção)
- **Data:**
- **Browser e sistema:**

| Teste | Resultado (Passou / Falhou / Parcial) | Números medidos | Observações |
|---|---|---|---|
| S1 Entrada anónima por código | | Tempo até o email chegar: ___ · Foi para o spam? ___ · Símbolo mais frequente: ___% · menos frequente: ___% | Mensagem exata se a Google bloqueou: |
| S2 Sessão dentro do Sites | | `google.script.run` no Sites: ___ · sessionStorage: ___ · localStorage: ___ · cookie: ___ | |
| S3 Quotas, cache e cadeado | | Emails restantes hoje: ___ · cache após 1 min: ___ · ms por chamada: ___ | O 2.º pedido esperou ___ ms |
| S4 PDF privado | | Maior PDF que abriu: ___ MB · tempo (1 / 5 / 10 MB): ___ / ___ / ___ s | O endereço direto abriu sem sessão? ___ |
| S5 Impressão e telemóvel | | | PDF no telemóvel: ___ · dentro do Sites: ___ |
| S6 UMD e fórmulas | | S6a: ___ · S6b: ___ | |

## Porta G0 — o que decidimos com cada resultado

| Resultado | Decisão |
|---|---|
| S1 falha | **Parar.** A Parte C fica anulada; abrir novo plano para WordPress no Plesk (abordagem B do desenho). |
| S1 passa, S3 com quota < 100/dia | Continuar, mas limitar pedidos de código (Config) e reavaliar com a Direção. |
| S4 falha ou máximo < 1 MB | Continuar **sem anexos PDF**: circulares e atas só em texto na Fase 1; registar o limite. |
| S2 falha | Continuar; na Fase 4 o painel abre numa página própria ligada a partir do Sites. |
| S5 falha | Continuar; a impressão faz-se a partir da página própria. |
| S6 falha na formatação de texto | Rever a estratégia anti-fórmulas das Tarefas 11 e 13 antes de as começar. |

## Decisão final (preenche a Direção com quem a acompanha)

- [ ] Avançar para a Fase 1 como planeado
- [ ] Avançar com as limitações acima (quais: ______)
- [ ] Mudar para WordPress no Plesk
