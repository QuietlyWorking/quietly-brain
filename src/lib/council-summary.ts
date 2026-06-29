// The /council disclosure chokepoint.
//
// council-summary.json is a CURATED ALLOWLIST (deny-by-default): it emits
// only explicitly-safe fields by construction, so a supporter name, a youth
// detail, or a verdict body has no path onto the public page to begin with.
// This module is the fail-closed BACKSTOP on top of that allowlist:
//
//   1. assertNoProtectedNames() scans the raw source and THROWS at build
//      time if any supporter or youth name ever appears. A protection
//      chokepoint must fail the build, never silently ship. The build
//      breaking loudly is the point; a curation slip can never deploy.
//   2. deepSweep() runs every string through the shared sweep (em-dash to
//      ellipsis, plus the same name redaction the dev-map render uses) as
//      defense in depth. The repo-wide em-dash-scrub already fails the
//      build on a literal dash in this source; this is the second guard.
//
// Both guards draw their name lists from src/lib/anonymity.ts, the single
// source shared with the dev-map render, so the two public paths can never
// drift to different lists.

import summaryJson from './council-summary.json';
import { sweep, SUPPORTER_NAMES, YOUTH_NAMES } from './anonymity';

export interface CoreSeat {
	role: string;
	note: string;
}

export interface FacultyCategory {
	label: string;
	count: number;
}

export interface CouncilSummary {
	name: string;
	tagline: string;
	intro: string;
	coreQuorum: {
		heading: string;
		blurb: string;
		seats: CoreSeat[];
	};
	faculty: {
		heading: string;
		blurb: string;
		total: number;
		totalNote: string;
		categories: FacultyCategory[];
	};
	loop: {
		heading: string;
		blurb: string;
		states: string[];
	};
	ratificationGate: {
		heading: string;
		blurb: string;
	};
	honestN: {
		heading: string;
		blurb: string;
		ratifiedDecisions: number;
		categories: number;
		note: string;
	};
}

const PROTECTED_NAMES = [...SUPPORTER_NAMES, ...YOUTH_NAMES];

// Fail-closed: a protected name anywhere in the curated source is a curation
// bug, and the build must stop rather than ship it.
function assertNoProtectedNames(obj: unknown, path = 'council-summary'): void {
	if (typeof obj === 'string') {
		for (const name of PROTECTED_NAMES) {
			if (obj.includes(name)) {
				throw new Error(
					`council-summary leak: protected name "${name}" found at ${path}. ` +
						'The /council disclosure is counts and categories only; remove the name.'
				);
			}
		}
	} else if (Array.isArray(obj)) {
		obj.forEach((v, i) => assertNoProtectedNames(v, `${path}[${i}]`));
	} else if (obj && typeof obj === 'object') {
		for (const [k, v] of Object.entries(obj)) {
			assertNoProtectedNames(v, `${path}.${k}`);
		}
	}
}

// Em-dash and name backstop on every string. Drops keys prefixed with "_"
// (authoring notes like _discipline) so they never reach the client.
function deepSweep<T>(obj: T): T {
	if (typeof obj === 'string') return sweep(obj) as unknown as T;
	if (Array.isArray(obj)) return obj.map((v) => deepSweep(v)) as unknown as T;
	if (obj && typeof obj === 'object') {
		const out: Record<string, unknown> = {};
		for (const [k, v] of Object.entries(obj)) {
			if (k.startsWith('_')) continue;
			out[k] = deepSweep(v);
		}
		return out as unknown as T;
	}
	return obj;
}

// Build-time entry point. Called from +page.server.ts so the sweep runs at
// SSR/build time and the client only ever receives already-safe data.
export function prepareCouncilSummary(): CouncilSummary {
	assertNoProtectedNames(summaryJson);
	return deepSweep(summaryJson) as CouncilSummary;
}
