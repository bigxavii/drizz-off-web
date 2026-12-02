export const sleep = (segundos: number) =>
  new Promise<void>(resolve => setTimeout(resolve, segundos * 1000))
