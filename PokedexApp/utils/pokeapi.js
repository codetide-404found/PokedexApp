export const POKEAPI_BASE = "https://pokeapi.co/api/v2";

// The /pokemon list endpoint only returns a name + a url, not an id or an
// image, so we pull the id out of the url ourselves.
export function getIdFromUrl(url) {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

export function getArtworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
