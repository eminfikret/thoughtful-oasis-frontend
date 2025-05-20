import camelcaseKeys from "camelcase-keys";

export function camelize<T = any>(input: any): T {
   return camelcaseKeys(input, { deep: true }) as T;
}