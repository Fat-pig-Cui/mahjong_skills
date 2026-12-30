#!/usr/bin/env node
/** Resolve and build the canonical replay builder runtime from the sibling submodule. */

import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export const skillsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const builderRoot = path.resolve(
    process.env.MAJSOUL_REPLAY_BUILDER_ROOT || path.join(skillsRoot, '..', 'majsoul_replay_builder'),
);
export const runtimeRoot = path.join(builderRoot, 'tools', '.generated', 'replay_editor');

const isFile = target => {
    try {
        return fs.statSync(target).isFile();
    } catch {
        return false;
    }
};

export function ensureRuntime({stdio = 'inherit'} = {}) {
    const buildScript = path.join(builderRoot, 'tools', 'build_replay_runtime.mjs');
    if (!isFile(buildScript))
        throw new Error(`majsoul_replay_builder not found: ${builderRoot}`);
    execFileSync(process.execPath, [buildScript], {cwd: builderRoot, stdio});
    const entry = path.join(runtimeRoot, 'core', 'calc_fan.js');
    if (!isFile(entry))
        throw new Error(`canonical replay builder runtime missing: ${entry}`);
    return runtimeRoot;
}
