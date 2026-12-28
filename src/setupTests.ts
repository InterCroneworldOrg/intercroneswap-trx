// jsdom and Node use different realms. Web3 expects Node Buffers to be Uint8Arrays.
import { Buffer } from 'buffer';
import { TextDecoder, TextEncoder } from 'util';

Object.assign(globalThis, { Uint8Array: Object.getPrototypeOf(Buffer), TextDecoder, TextEncoder });
