import type { Product } from "./types";

export function piecesToTrays(pieces: number, piecePerTray: number) {
  return Math.ceil(pieces / piecePerTray);
}

export function traysToPieces(trays: number, piecePerTray: number) {
  return trays * piecePerTray;
}

export function findProduct(products: Product[], id: string) {
  return products.find(p => p.id === id);
}
