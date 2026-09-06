import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const README = 'README.md';
const START = '<!-- cloc:start -->';
const END = '<!-- cloc:end -->';
const ARGS = ['.', '--exclude-dir=node_modules'];

function stripTiming(output) {
	return output.replace(/^(github\.com\/AlDanial\/cloc\s+v\s+\S+).*$/m, '$1');
}

function runCloc() {
	try {
		return stripTiming(execFileSync('cloc', ARGS, { encoding: 'utf8' }).trim());
	} catch (error) {
		if (error.code === 'ENOENT') return null;
		throw error;
	}
}

const output = runCloc();

if (output === null) {
	console.warn('cloc not found on PATH — leaving README unchanged.');
	process.exit(0);
}

const readme = readFileSync(README, 'utf8');
const start = readme.indexOf(START);
const end = readme.indexOf(END);

if (start === -1 || end === -1 || end < start) {
	console.error(`Missing ${START} / ${END} markers in ${README}.`);
	process.exit(1);
}

const block = `${START}\n\n\`\`\`text\n${output}\n\`\`\`\n\n${END}`;
const next = readme.slice(0, start) + block + readme.slice(end + END.length);

if (next === readme) {
	console.log('cloc stats already up to date.');
	process.exit(0);
}

writeFileSync(README, next);
console.log('Updated cloc stats in README.md');
