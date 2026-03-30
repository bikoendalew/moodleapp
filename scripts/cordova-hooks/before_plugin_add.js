#!/usr/bin/env node

const { spawnSync } = require('node:child_process');
const path = require('node:path');

const plugins = process.env.CORDOVA_PLUGINS || '';
if (!plugins.includes('cordova-plugin-moodleapp')) {
    process.exit(0);
}

console.log('Building cordova-plugin-moodleapp');

const pluginDir = path.resolve(__dirname, '..', '..', 'cordova-plugin-moodleapp');
const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';

const result = spawnSync(npmCommand, ['run', 'prod'], {
    cwd: pluginDir,
    stdio: 'inherit',
    shell: false,
});

if (result.error) {
    console.error(result.error.message);
    process.exit(1);
}

process.exit(result.status ?? 1);
