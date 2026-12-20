/** Turns a codename into a number, so the same user always gets the same avatar color. */
export function codenameToSeed(codename: string): number {
  return codename.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
}
