import contenthashToUri, { hexToUint8Array } from './contenthashToUri';

describe('#contenthashToUri', () => {
  it('1inch.tokens.eth contenthash', () => {
    expect(contenthashToUri('0xe3010170122013e051d1cfff20606de36845d4fe28deb9861a319a5bc8596fa4e610e8803918')).toEqual(
      'ipfs://QmPgEqyV3m8SB52BS2j2mJpu9zGprhj2BGCHtRiiw2fdM1',
    );
  });
  it('IPNS identity contenthash', () => {
    expect(contenthashToUri('0xe5010170000d74726f6e2e49537761702e696f')).toEqual('ipns://tron.ISwap.io');
  });
});

describe('#hexToUint8Array', () => {
  it('common case', () => {
    expect(hexToUint8Array('0x010203fdfeff')).toEqual(new Uint8Array([1, 2, 3, 253, 254, 255]));
  });
});
