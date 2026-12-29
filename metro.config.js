const { createHash } = require('node:crypto');
const { isAbsolute, relative } = require('node:path');

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Expo numbers modules in the order it meets them, so one new file renames
// every story's script. A number made from the module's path stays the same
// from build to build, which lets previews share the live site's scripts
// (scripts/share-assets.mjs). Expo's own path-based ids are text and come with
// a different module loader (EXPO_USE_METRO_REQUIRE).
config.serializer.createModuleIdFactory = () => {
  const paths = new Map();
  return (path) => {
    // Expo's made-up modules have a name, not a place on disk.
    const name = isAbsolute(path) ? relative(__dirname, path) : path;
    const id = createHash('sha256').update(name).digest().readUIntBE(0, 5);
    const other = paths.get(id);
    if (other !== undefined && other !== name) {
      throw new Error(`${name} and ${other} got the same module number; rename one of them`);
    }
    paths.set(id, name);
    return id;
  };
};

module.exports = config;
