# ISwap Interface

An open source interface for ISwap -- a protocol for decentralized exchange of Tron tokens.

- Website: [InterCroneswap.com](https://intercroneswap.com)
- Interface: [trx.intercroneswap](https://trx.intercroneswap.com)
- Docs: [ISwap/docs/](https://docs.intercroneswap.finance)
- Email: [office@intercroneswap.com](mailto:office@intercroneswap.com)

- X: [X/](https://twitter.com/IntercroneWorld)
- IG: [instagram.com/intercrone/](https://www.instagram.com/intercrone)
- FB: [facebook.com/InterCrone/](https://www.facebook.com/InterCrone)
- YT: [youtube.com/c/InterCroneWorld/](https://www.youtube.com/c/InterCroneWorld)
- TG: [t.me/intercroneworld/](https://t.me/intercroneworld)

## Accessing the ISwap Interface

To access the ISwap Interface, use an IPFS gateway link from the
[latest release](https://github.com/ISwap/ISwap-interface/releases/latest),
or visit [InterCrone World](https://Intercroneswap.com).

## Listing a token

Please see the
[@ISwap/default-token-list](https://github.com/InterCroneworldOrg/token-lists/blob/main/intercroneswap_default.json)
repository.

## Development

### Install Dependencies

```bash
nvm use
npm ci
```

Use Node.js 22 and the committed npm lockfile. The project keeps npm's
legacy peer resolution because react-scripts 5 declares TypeScript 3/4 peers.
Run these checks with TypeScript 5 before merging into `dev3`:

```bash
npm run typecheck
npm run lint
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

### Run

```bash
npm start
```

### Configuring TronGrid

Create `.env.local` (do not commit it) and add your free TronGrid key:

```bash
REACT_APP_NETWORK_URL=https://api.trongrid.io
REACT_APP_TRONGRID_API_KEY=your_trongrid_key
```

The interface reduces RPC usage with shared in-flight de-duplication, a short
read cache, a request gap and 30-second block polling. These values can be tuned:

```bash
REACT_APP_RPC_POLLING_INTERVAL_MS=30000
REACT_APP_RPC_CACHE_TTL_MS=12000
REACT_APP_RPC_MIN_INTERVAL_MS=120
```

`REACT_APP_*` values are embedded into the browser bundle. Configure domain
restrictions for the key in TronGrid. For a secret key, put a small server-side
proxy in front of TronGrid instead.

### Configuring the environment (optional)

To have the interface default to a different network when a wallet is not connected:

1. Make a copy of `.env` named `.env.local`
2. Change `REACT_APP_NETWORK_ID` to `"{YOUR_NETWORK_ID}"`
3. Change `REACT_APP_NETWORK_URL` to e.g. `"https://{YOUR_NETWORK_ID}.infura.io/v3/{YOUR_INFURA_KEY}"`

Note that the interface only works on testnets where both
[ISwap V1](https://intercroneswap.com/docs/v1/smart-contracts/factory/) and
[multicall](https://github.com/makerdao/multicall) are deployed.
The interface will not work on other networks.

## Contributions

**Please open all pull requests against the `dev3` branch.**
CI checks will run against all PRs.

## Accessing ISwap Interface

The ISwap Interface supports swapping against, and migrating or removing liquidity from ISwap . However,
if you would like to use ISwap, the ISwap interface for mainnet and testnets is accessible via IPFS gateways
linked from the [v1.0.0 release](https://github.com/ISwap/ISwap-interface/releases/tag/v1.0.0).
