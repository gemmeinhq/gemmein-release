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

export const ENGINE_VERSION = "0.31.4";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "65f077bb89cd586f52e3f8bfaea41126ddbe9be5a32d5c500ed8aae031268b65",
  "llms.txt": "67465d35ad808a4b023df4265ac8c4afd4a24758ae532b9fef38d52deaafcc4c",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
