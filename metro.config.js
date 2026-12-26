const { createHash } = require('node:crypto');
const { relative } = require('node:path');

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Expo numbers modules in the order it meets them, so one new file renames
// every story's script. A number made from the module's path stays the same
// from build to build, which lets previews share the live site's scripts
// (scripts/share-assets.mjs) and returning readers keep the ones they have.
config.serializer.createModuleIdFactory = () => (path) =>
  createHash('sha256').update(relative(__dirname, path)).digest().readUIntBE(0, 6);

module.exports = config;
