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

export const ENGINE_VERSION = "0.31.3";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "c6201cb42655bb0b7b6d7dbf952c2bfd7cdcfa5844a70d9961cab6f3165107e5",
  "llms.txt": "1faf4f83522a0d4b6f0cb524131cfe5f1b161974d893c9dcf55b28a63eac4eb5",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
