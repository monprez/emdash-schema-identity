/**
 * A registry install does not run under the slug: EmDash derives a runtime ID
 * from the publisher and slug, and the public route answers only there. The
 * author box drops a failed lookup silently, so a wrong ID in the example or
 * the docs shows up as missing credentials, never as an error.
 */

import { expect, it } from "vitest";

import manifest from "../emdash-plugin.jsonc?raw";
import example from "../examples/AuthorCredentials.astro?raw";
import security from "../listing/security.md?raw";
import readme from "../README.md?raw";

/** As makeRegistryPluginId in EmDash's src/registry/plugin-id.ts, which it does not export. */
async function registryPluginId(publisher: string, slug: string): Promise<string> {
	const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${publisher}\n${slug}`));
	const bits = [...new Uint8Array(hash)].map((b) => b.toString(2).padStart(8, "0")).join("");
	const chars = bits.match(/.{5}/g)!.slice(0, 16);
	return `r_${chars.map((c) => "abcdefghijklmnopqrstuvwxyz234567"[parseInt(c, 2)]).join("")}`;
}

function manifestField(key: string): string {
	const match = new RegExp(`^\\t"${key}": "([^"]+)"`, "m").exec(manifest);
	if (!match) throw new Error(`no top-level "${key}" in emdash-plugin.jsonc`);
	return match[1]!;
}

const id = await registryPluginId(manifestField("publisher"), manifestField("slug"));

it("the author box looks people up under the registry ID by default", () => {
	expect(/pluginId = "([^"]+)"/.exec(example)?.[1]).toBe(id);
	// Every use goes through the prop, so a config install can override it.
	expect(example).toContain("handlePublicPluginApiRoute(pluginId,");
	expect(example).not.toContain("/api/plugins/schema-identity/");
});

it.each([
	["README.md", readme],
	["listing/security.md", security],
])("%s documents the route under the registry ID", (_file, text) => {
	const documented = [...text.matchAll(/\/api\/plugins\/([\w-]+)\/people/g)].map((m) => m[1]);
	expect(documented.length).toBeGreaterThan(0);
	expect(new Set(documented)).toEqual(new Set([id]));
	for (const [found] of text.matchAll(/\br_[a-z2-7]{16}\b/g)) expect(found).toBe(id);
});
