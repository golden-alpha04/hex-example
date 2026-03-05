import { coeff } from "../config";
export * from './file';

export class DataFormatter {
  string2array = (val: string): number[] => {
    const arr = Array.from(Buffer.from(val, "ascii"));
    for (let i = 0; i < arr.length; i++) {
      arr[i]! += this.getDeltaByIndex(i);
    }
    return arr;
  };

  array2string = (val: number[]): string => {
    return val.map(it => it.toString(16)).join(",");
    // return Buffer.from(val).toString("ascii");
    // return Uint8Array.from(val).toString()
  };

  private getDeltaByIndex = (idx: number) => {
    const { a, b, c, d } = coeff;
    return (Math.pow(idx + a, b) * c) % d;
  };

  encrypt = (val: string): string => {
    if (!val) return '';
    return this.array2string(this.string2array(val));
  };

  decrypt = (val: string) => {
    if (!val) return '';
    // const arr = Array.from(Buffer.from(val, "ascii"));
    const arr = val.split(',').map(it => parseInt(it, 16));
    for (let i = 0; i < arr.length; i++) {
      arr[i]! -= this.getDeltaByIndex(i);
    }
    return Buffer.from(arr).toString("ascii");
  };
}

export const dataFormatter = new DataFormatter();

export const tryout = (data: string) => {
  const ba = Array.from(Buffer.from(data));
  return ba;
};

export const ba2string = (value: number[]): string => {
  return value.join(",");
};
