# ARA 1925 — Beer Styles Explorer

[English](README.md) · [Português](README.pt-BR.md) · **[Español](README.es.md)**

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1925 logo" width="96">

> Cada estilo en un solo espectro — amargor, fuerza y el plato adecuado al lado.

## Qué hace

Beer Styles Explorer mantiene un pequeño catálogo integrado de estilos clásicos (ABV, IBU, color SRM, temperatura de servicio y maridajes clásicos) y puntúa cada uno contra tu plato y tus límites. La percepción de amargor se estima con una razón tipo BU:GU, para que una cerveza fuerte y dulce no parezca tan amarga como sugiere su IBU solo.

- Catálogo de 12 estilos clásicos con ABV / IBU / SRM / temperatura de servicio
- Puntuación de maridaje para un plato, con filtros maxIbu / maxAbv / familia
- Razón de percepción de amargor (IBU en relación con la fuerza), no solo el IBU crudo
- Panel, CLI y API JSON local trilingües EN/PT/ES; cero dependencias

Demo offline determinista (datos ficticios fijos):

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

Captura del panel local:

![print](assets/print.png)

Gráfico generado por la propia herramienta (comando `grafico`, reproducible byte a byte):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1925 --version
./bin/ara1925 demo
./bin/ara1925 explore exemplo/pairing.json
./bin/ara1925 grafico assets/grafico.svg
./bin/ara1925 serve   # http://127.0.0.1:19250
```

Luego abre el panel, o llama a la API:

```bash
curl http://127.0.0.1:19250/api/health
curl http://127.0.0.1:19250/api/demo
curl -X POST http://127.0.0.1:19250/api/explore -H 'content-type: application/json' -d @exemplo/pairing.json
```

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1925","porta":19250}`
- `GET /api/demo` → deterministic demo result
- `POST /api/explore` → analysis of the JSON you send (see `exemplo/pairing.json`)

## Pruebas

```bash
make check
```

## Privacidad

Todo se ejecuta en tu máquina, enlazado solo a `127.0.0.1`. Sin cuentas, sin telemetría, sin llamadas de red externas, cero dependencias (solo biblioteca estándar).

## Límites honestos

Límites honestos: esta herramienta trata de cerveza, una bebida alcohólica. Es solo para adultos en edad legal para beber — bebe con responsabilidad, nunca conduzcas después de beber y ten en cuenta que los rangos de estilos son valores típicos, no un análisis de laboratorio de una botella concreta. Las puntuaciones de maridaje son un punto de partida para tu paladar, no una regla.

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
