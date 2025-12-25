export class DataFormatter {
  string2array = () => {

  }

  array2string = () => {

  }

  private getBADelta = (idx: number) => 0
}

export const tryout = (data: string) => {
  const ba = Array.from(Buffer.from(data));
  return ba;
};

export const ba2string = (value: number[]): string => {
  return value.join(",");
};
