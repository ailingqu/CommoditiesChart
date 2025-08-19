#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const changelogPath = path.resolve(process.cwd(), 'CHANGELOG.md');
const args = process.argv.slice(2);

function readChangelog() {
	if (!fs.existsSync(changelogPath)) {
		throw new Error('CHANGELOG.md not found');
	}
	return fs.readFileSync(changelogPath, 'utf8');
}

function extract(version, changelog) {
	// Match sections like: ## [1.2.3] - 2025-01-01 ... until next ## [
	const pattern = version
		? new RegExp(`^## \\[${version}\\][\\s\\S]*?(?=^## \\[|\
\
$)`, 'm')
		: new RegExp(`^## \\[[0-9]+\\.[0-9]+\\.[0-9]+\\][\\s\\S]*?(?=^## \\[|\
\
$)`, 'm');
	const match = changelog.match(pattern);
	if (!match) return '';
	return match[0];
}

function main() {
	const flags = new Set(args.filter(a => a.startsWith('--')));
	const versionArg = args.find(a => /^v?\d+\.\d+\.\d+$/.test(a));
	const version = versionArg ? versionArg.replace(/^v/, '') : '';
	const outputIdx = args.indexOf('--output');
	const outputPath = outputIdx !== -1 ? args[outputIdx + 1] : '';

	const changelog = readChangelog();
	const notes = extract(version, changelog);

	if (flags.has('--validate')) {
		if (!notes) {
			console.error('No release notes found in CHANGELOG.md');
			process.exit(1);
		}
		console.log('OK');
		return;
	}

	if (!notes) {
		console.error('No release notes found.');
		process.exit(1);
	}

	if (outputPath) {
		fs.writeFileSync(outputPath, notes);
		console.log(`Wrote release notes to ${outputPath}`);
	} else {
		console.log(notes);
	}
}

main();
