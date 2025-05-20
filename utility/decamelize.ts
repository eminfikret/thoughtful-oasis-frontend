import decamelizeKeys from "decamelize-keys";

export function decamelize<T = any>(input: any): T {
   return decamelizeKeys(input, { deep: true }) as T;
}
