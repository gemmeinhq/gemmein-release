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

export const ENGINE_VERSION = "0.31.0";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "2a6b9ad7d7c85e27a189f7c870ad076246fc2fc88648a08d6123d120b9494318",
  "llms.txt": "f3a3c80003864ae395d7fb202932f0ecb6db7295b507fbb27fa2ad9db4a30ffb",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
