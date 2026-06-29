// Single source of truth for the public-surface anonymity sweep.
//
// Both render paths that emit prose to brain.quietlyos.org import their
// sweep from here so the lists can never drift apart:
//   - brain-development-map.ts  (the dev-map / build-map render)
//   - council-summary.ts        (the /council disclosure render)
//
// Drift between two copies of these lists is exactly the failure mode that
// would let a supporter name leak through one path while the other stays
// clean. One module, one list, one sweep. Per the kickoff anonymity
// discipline and memory/feedback_public_surfaces_no_supporter_names.md.
//
// IMPORTANT: this is a fail-closed BACKSTOP, not the primary defense. The
// primary defense is allowlist-by-construction: a curated artifact emits
// only explicitly-safe fields, so a supporter name has no path to the page
// to begin with. This sweep is the second guarantee that breaks the build
// if one ever leaks through anyway.

// ---------- supporter-anonymity sweep ----------
// Mirror of memory/feedback_public_surfaces_no_supporter_names.md: the
// supporter ORGANIZATION name AND the individuals associated with it.
// Longest multi-word names first so they match before shorter tokens.

export const SUPPORTER_NAMES = [
	'GreenCal Construction',
	'Petersen Legacy Law',
	'Gotham Good Dogs',
	'Orange County Newspapers',
	'Hazel Serrano',
	'Serrano family',
	'PetersenLegacyLaw',
	'GothamGoodDogs',
	'GreenCal',
	'Serrano',
	'Ramona',
	'Elaine',
	'OCN',
	'Sandra'
];

// ---------- youth protection sweep ----------
// Per 005 Operations/Directives/qwf_youth_protection_standard.md: never
// name a youth participant on a public surface. Empty today (no youth
// referenced in any rendered content). This is the framework for future
// additions; prefer hand-anonymized prose over relying on a sweep.

export const YOUTH_NAMES: string[] = [];

export const ANON_SUPPORTER = 'a supporter brand';
export const ANON_YOUTH = 'a program participant';

// U+2014 em dash and U+2013 en dash by code point. This source stays clean
// of the literal characters so the em-dash-scrub step does not flag it.
export const EM_DASH = String.fromCharCode(0x2014); // em dash
export const EN_DASH = String.fromCharCode(0x2013); // en dash

// Substitute em/en dashes to ellipsis, then redact any supporter or youth
// name. Used as the fail-closed backstop on every prose field that reaches
// the public page.
export function sweep(text: string | undefined): string {
	if (!text) return '';
	let t = text.split(EM_DASH).join('...').split(EN_DASH).join('...');
	for (const name of SUPPORTER_NAMES) {
		if (t.includes(name)) t = t.split(name).join(ANON_SUPPORTER);
	}
	for (const name of YOUTH_NAMES) {
		if (t.includes(name)) t = t.split(name).join(ANON_YOUTH);
	}
	return t;
}
