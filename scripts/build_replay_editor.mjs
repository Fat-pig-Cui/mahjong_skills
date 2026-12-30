#!/usr/bin/env node
/** Build the canonical replay-builder runtime from the sibling submodule. */

import {ensureRuntime, runtimeRoot} from './replay_editor_runtime.mjs';

ensureRuntime();
console.log(`PASS canonical replay-builder build: ${runtimeRoot}`);
