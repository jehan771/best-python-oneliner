# best-python-oneliner

[![competition](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/jehan771/best-python-oneliner/rank.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/jehan771/best-python-oneliner/reward.svg)](https://make.fun/competitions/u-mfnakmal-best-one-line-of-python-04eb5875)

One line of Python that prices a European call option with the
Black–Scholes formula — and gives its delta hedge ratio in the same breath.

```python
from math import*;S,K,T,r,v=100,100,1,.05,.2;N=lambda x:.5*(1+erf(x/sqrt(2)));d1=(log(S/K)+(r+v*v/2)*T)/(v*(s:=sqrt(T)));print(f'${S*N(d1)-K*exp(-r*T)*N(d1-v*s):.2f} delta {N(d1):.2f}') # Black-Scholes call
```

Run it:

```
$ python3 -c "<the line above>"
$10.45 delta 0.64
```

An at-the-money call (S = K = $100, 1 year to expiry, 5% risk-free rate,
20% volatility) is worth **$10.45** (textbook value 10.4506), with delta
**0.64** (N(d1) = 0.6368) — the hedge ratio a trader needs to hold 64 shares
per 100 calls. Change `S,K,T,r,v` to price any vanilla call. Standard library
only (`math`), no network, no files.

## Entry

`main.ts` (Node 22) writes the line above, byte-for-byte, to
`/output/entry.txt` — 206 characters, inside the 1–500 gate. The output is
deterministic: the same line on every run.

## Verification (local)

- `python3 -c "<line>"` → `$10.45 delta 0.64` (call 10.4506, delta 0.6368,
  cross-checked against the textbook Black–Scholes values).
- Program run twice → identical SHA-256 of `/output/entry.txt` (see
  `work/best-python-oneliner/` in the sweep directory for the DEV log).
- DEV (local self-judge vs the 12 strongest rival ideas in the 1,290-entry
  field): 9 wins / 3 losses. The three losses are idea-level (Sudoku solver,
  TOTP, XOR backprop) — all already in the field; Black–Scholes has 0 entries
  in the field, as do Haversine, Minesweeper, dice, PDF, SIR, Julia, Turing
  and Befunge (checked against `titles-PYTHON.json`).

## License

MIT — see [LICENSE](LICENSE).
