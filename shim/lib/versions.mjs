// THE COMPILE-TIME CONSTANTS (CARVE-BOUNDARY hash law).
//
// These hashes are baked into the published npm package and are the ONLY
// thing the downloaded engine is verified against. They are never fetched
// at runtime and never served from the CDN — the hash travels through npm,
// the artifact travels through downloads.gemmein.com, and compromising one
// channel is useless without the other.
//
// Updated ONLY by the promotion ritual (PROMOTION.md). The TBD placeholder
// fails closed: the shim refuses to download anything until a real release
// has been promoted.

export const ENGINE_VERSION = "0.31.2";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "c0445e4f51ca8cc2892c002dad80718a6ad78acc0de86644771b6963ceed040e",
  "llms.txt": "bfc6be1bbf6d3c1b05cd161b2746db80e652972f9aa606d93559376f9c1e8e3e",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
