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

export const ENGINE_VERSION = "0.31.6";

/** file name -> hex sha256 */
export const ENGINE_FILES = {
  "gemmein.js": "97e233e39f1233d3ddea8f26a7f1a06689d8870f649e16c7535ba032e6d94687",
  "llms.txt": "189a8e50f7f7eb4dd6004cc768d3179749c531ba5ef9601e1c097891b8107155",
};

export const DOWNLOAD_BASE = "https://downloads.gemmein.com/engine";
