import { identifyV4 } from "./xml.mjs";

/** @satisfies {import("./format.mjs").Format} */
export const ipa = {
  name: "ipa",
  type: "application",
  marker: "<?xml",
  closers: ["</us-patent-application>", "</sequence-cwu>"],
  ext: "xml",
  identify: identifyV4({ type: "application", root: "us-patent-application" }),
};
