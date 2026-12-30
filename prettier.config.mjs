import { createRequire } from 'node:module';
import config from '@theguild/prettier-config';

// Plugins are hoisted under @theguild/prettier-config, so resolve them from there.
const require = createRequire(import.meta.resolve('@theguild/prettier-config'));

// eslint-disable-next-line import/no-default-export -- prettier requires a default export
export default {
  ...config,
  plugins: config.plugins.map(plugin => require.resolve(plugin)),
  proseWrap: 'always',
};
