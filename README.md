# Backtest for Gloomberb

Tests a long-only trading rule on a listing's daily history and sets it beside buy-and-hold: return, volatility, Sharpe, drawdown, time in market, every trade and the growth curve.

![BT AAPL: a golden cross tested over ten years against buy-and-hold](screenshot.webp)

## Install

```sh
gloom install gloom-sh/gloom-backtest
```

Then open `BT` with a symbol, for example `BT AAPL` (`BTST` is the same view).

## Rules

Pick one of six strategies (golden cross, 200-day trend, RSI reversion, MACD cross, Bollinger reversion, 55/20 breakout), or press `e` and type your own:

```
entry: sma(50) crosses above sma(200) and rsi(14) < 70
exit:  close < sma(200)
```

Operands are `close`, `open`, `high`, `low`, a number, `weekday`, `day_of_month`, `sma(n)`, `ema(n)`, `rsi(n)`, `macd(fast,slow,signal)`, `macd_signal(fast,slow,signal)`, `bb_upper(n,k)`, `bb_lower(n,k)`, `highest(n)` and `lowest(n)`. Compare them with `>`, `<`, `>=`, `<=`, `==`, `!=`, `crosses above` and `crosses below`, and join conditions with `and`.

From a shell:

```sh
gloom fn BT AAPL --preset trend-200 --lookback max
gloom fn BT SPY --entry 'rsi(14) < 30' --exit 'rsi(14) > 50' --cost 10 --end 2025-12-31 --json
gloom fn BT SPY --csv --equity --output curve.csv
```

## What a run does

- One instrument, long or in cash. A signal at one close fills at the next session's open, with the cost you set on each side (5 basis points unless changed).
- Returns are on the price alone. Dividends, fund distributions, borrowing and interest on cash are left out.
- The newest session is left out while its bar can still change. Give `--end` a date to get the same result every time.
- A continuous future (`CL=F`) is back-adjusted at each roll, so the test holds one contract's returns. The report says so.
- Volatility and Sharpe use 252 sessions a year for an exchange, 260 for a currency pair and 365 for a market that never closes.

Prices come from the data sources set up in Gloomberb. The plugin itself contacts no server.

## Development

```sh
bun install
ln -s /path/to/gloomberb node_modules/gloomberb
ln -s /path/to/gloomberb/node_modules/react node_modules/react
bun run typecheck
bun test
```

## License

MIT
