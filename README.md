# ethernaut-playground

working through the ethernaut challenges to learn solidity security stuff. using hardhat to write local tests for each level before submitting on-chain.

## levels done so far

- [x] 0 - hello ethernaut (just the intro, no test needed)
- [x] 1 - fallback
- [x] 2 - fallout
- [x] 3 - coin flip
- [x] 4 - telephone
- [x] 5 - token
- [x] 6 - delegation
- [x] 7 - force
- [x] 8 - vault
- [x] 9 - king

## setup

```
npm install
npx hardhat test
```

## notes

each level has a contract in `contracts/` and a matching test in `test/`. some levels need an attacker contract too (coin flip, telephone, force, king).

the token level (05) uses solidity 0.6.0 because you need the old compiler for the integer overflow bug to work. hardhat config has both compilers set up.

## useful links

- https://ethernaut.openzeppelin.com/
- https://hardhat.org/docs
