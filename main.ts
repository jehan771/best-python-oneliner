// best-python-oneliner: writes one line of Python to /output/entry.txt.
//
// The line is a Black-Scholes European call pricer (plus its delta hedge
// ratio) in a single Python expression. It prices an at-the-money call
// (S = K = 100, T = 1 year, r = 5%, volatility = 20%) and prints
// "$10.45 delta 0.64" — the textbook values (call 10.4506, N(d1) 0.6368).
// No network, no dependencies beyond the Python 3 standard library's math.
// Deterministic: the program writes the exact same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "from math import*;S,K,T,r,v=100,100,1,.05,.2;N=lambda x:.5*(1+erf(x/sqrt(2)));d1=(log(S/K)+(r+v*v/2)*T)/(v*(s:=sqrt(T)));print(f'${S*N(d1)-K*exp(-r*T)*N(d1-v*s):.2f} delta {N(d1):.2f}') # Black-Scholes call";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
