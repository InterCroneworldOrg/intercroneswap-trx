/// <reference types="react-scripts" />

declare module 'jazzicon' {
  export default function (diameter: number, seed: number): HTMLElement;
}

declare module 'fortmatic';
interface Ethereum {
  isMetaMask?: true;
  send: unknown;
  enable: () => Promise<string[]>;
  on?: (method: string, listener: (...args: any[]) => void) => void;
  removeListener?: (method: string, listener: (...args: any[]) => void) => void;
}
interface tronWeb {
  send: unknown;
  enable: () => Promise<string[]>;
  on?: (method: string, listener: (...args: any[]) => void) => void;
  removeListener?: (method: string, listener: (...args: any[]) => void) => void;
  request: any;
  trx?: { getBlock?: (m: string) => Promise };
  defaultAddress?: {
    base58?: '';
    hex?: string;
  };
  ready?: boolean;
  address?: { toHex: (address: string) => string };
  fullNode?: {
    chainType?: '';
    host?: string;
  };
}

interface TronProvider {
  isTronLink?: boolean;
  request: (args: { method: string; params?: any }) => Promise<any>;
  tronWeb?: tronWeb | false;
  on?: (event: string, listener: (...args: any[]) => void) => void;
  removeListener?: (event: string, listener: (...args: any[]) => void) => void;
}

interface Window {
  // ethereum?: {
  //   isMetaMask?: true
  //   on?: (...args: any[]) => void
  //   removeListener?: (...args: any[]) => void
  // },
  ethereum?: Ethereum;
  tronWeb?: tronWeb;
  tron?: TronProvider;
  tronLink?: TronProvider;
  web3?: Ethereum;
}
declare const __DEV__: boolean;
declare module 'tronweb';
declare module '@intercroneswap/java-tron-provider';
declare module 'trongrid';
declare module 'content-hash' {
  declare function decode(x: string): string;
  declare function getCodec(x: string): string;
}

declare module 'multihashes' {
  declare function decode(buff: Uint8Array): { code: number; name: string; length: number; digest: Uint8Array };
  declare function toB58String(hash: Uint8Array): string;
}

// TypeScript 4.9's legacy node resolution does not follow package subpath exports.
declare module 'node-vibrant/browser' {
  export { Vibrant } from 'node-vibrant/dist/esm/browser';
}
