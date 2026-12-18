# ARA 1925 — Beer Styles Explorer

[English](README.md) · **[Português](README.pt-BR.md)** · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1925 logo" width="96">

> Cada estilo num espectro só — amargor, força e o prato certo ao lado.

## O que faz

O Beer Styles Explorer mantém um pequeno catálogo embutido de estilos clássicos (ABV, IBU, cor SRM, temperatura de serviço e harmonizações clássicas) e pontua cada um contra o seu prato e seus limites. A percepção de amargor é estimada com uma razão tipo BU:GU, para uma cerveja forte e doce não parecer tão amarga quanto o IBU sozinho sugere.

- Catálogo de 12 estilos clássicos com ABV / IBU / SRM / temperatura de serviço
- Pontuação de harmonização para um prato, com filtros maxIbu / maxAbv / família
- Razão de percepção de amargor (IBU em relação à força), não só o IBU cru
- Painel, CLI e API JSON local trilíngues EN/PT/ES; zero dependências

Demo offline determinística (dados fictícios fixos):

```bash
./bin/ara1925 demo
```

```json
{
  "dish": "grilled sausage",
  "maxIbu": 45,
  "maxAbv": 6.5,
  "family": null,
  "verdict": "pairing",
  "kpis": [
    "Amber Ale",
    "28 IBU",
    "10 / 12"
  ],
  "items": [
    {
      "label": "Amber Ale",
      "value": "28 IBU",
      "sub": "ale · 5.6% ABV · SRM 14 · serve 9°C · toasty caramel malt",
  ...
}
```

Print do painel local:

![print](assets/print.png)

Gráfico gerado pela própria ferramenta (comando `grafico`, reproduzível byte a byte):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1925 --version
./bin/ara1925 demo
./bin/ara1925 explore exemplo/pairing.json
./bin/ara1925 grafico assets/grafico.svg
./bin/ara1925 serve   # http://127.0.0.1:19250
```

Depois abra o painel, ou chame a API:

```bash
curl http://127.0.0.1:19250/api/health
curl http://127.0.0.1:19250/api/demo
curl -X POST http://127.0.0.1:19250/api/explore -H 'content-type: application/json' -d @exemplo/pairing.json
```

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1925","porta":19250}`
- `GET /api/demo` → deterministic demo result
- `POST /api/explore` → analysis of the JSON you send (see `exemplo/pairing.json`)

## Testes

```bash
make check
```

## Privacidade

Tudo roda na sua máquina, ligado só em `127.0.0.1`. Sem contas, sem telemetria, sem chamadas de rede externa, zero dependências (só biblioteca padrão).

## Limites honestos

Limites honestos: esta ferramenta trata de cerveja, uma bebida alcoólica. É só para adultos em idade legal para beber — beba com responsabilidade, nunca dirija depois de beber e saiba que as faixas dos estilos são valores típicos, não análise de laboratório de uma garrafa específica. As pontuações de harmonização são um ponto de partida para o seu paladar, não uma regra.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
