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

export const ENGINE_VERSION = "0.31.5";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "c2e49fd6a031412e2be0b668b2fe33c3a1a7c84ce69296212441ee5fe709c5cd",
  "llms.txt": "682846d0be89aa0eb51dffe9ce198688f331bfb65e2ba80fb71e44c6e3ccbe1e",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
