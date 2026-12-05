import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

import type { GithubClient } from '@sektek/generator-base';

import type { ResolveGeneratedDestinationOptions } from './types/index.js';
import { resolveGeneratorPackagePath } from './package-resolver.js';

// A generated name must be exactly one safe path segment — no separators,
// no dot-segments — before it's ever joined onto `cwd`. Otherwise a bad
// `generateName()` (a future randomProjectName() change, or a test's own
// override) could produce something like '../elsewhere' or 'a/b' and
// escape cwd or create unintended nested directories instead of just
// failing loudly.
const SAFE_PATH_SEGMENT = /^[^/\\]+$/;

/**
 * Whether `name` is safe to join onto a directory as a single path segment
 * — used both for the hard guard in `resolveGeneratedDestination` below and
 * for the wizard's inline validation of a user-typed project name (see
 * `wizard/steps/project-name-error.ts`), where a graceful rejection is wanted
 * instead of a thrown error.
 *
 * @param name - The candidate name.
 * @returns Whether `name` is a safe single path segment.
 */
export function isSafePathSegment(name: string): boolean {
  return (
    name !== '' && name !== '.' && name !== '..' && SAFE_PATH_SEGMENT.test(name)
  );
}

/**
 * Throws unless `name` is safe to join onto a directory as a single path
 * segment.
 *
 * @param name - The candidate name from `generateName()`.
 */
function assertSafePathSegment(name: string): void {
  if (!isSafePathSegment(name)) {
    throw new Error(
      `resolveGeneratedDestination(): generateName() returned ${JSON.stringify(name)}, which isn't a safe single path segment.`,
    );
  }
}

// Matches `projectNamePrompt`'s own `name` — the wizard validates this
// step's answer against the filesystem (see wizard/wizard.tsx's submitGenerated).
export const PROJECT_NAME_KEY = 'projectName';

/**
 * Describes what `name` collides with, if anything: an existing directory at
 * `dest`, or (when a GitHub client is given) an existing GitHub repo.
 *
 * @param dest - The absolute destination path for `name`.
 * @param name - The candidate project name.
 * @param client - The GitHub client, when `createRepo` is set.
 * @param auth - The resolved GitHub auth, when `client` is set.
 * @param opts - The options `resolveGeneratedDestination` was called with.
 * @returns A phrase describing the collision, or undefined when `name` is free.
 */
async function findCollision(
  dest: string,
  name: string,
  client: GithubClient | undefined,
  auth: { token: string } | undefined,
  opts: ResolveGeneratedDestinationOptions,
): Promise<string | undefined> {
  if (existsSync(dest)) {
    return `a directory already exists at ${dest}`;
  }
  if (!client || !auth) {
    return undefined;
  }
  const { exists, owner } = await client.repoExists(auth, {
    owner: opts.repoOwner,
    name,
  });
  if (!exists) {
    return undefined;
  }
  const repo = owner ? `${owner}/${name}` : name;
  return `the GitHub repo ${repo} already exists`;
}

/**
 * Picks an available `adjective-noun` destination directory under `cwd`:
 * not already present on disk, and (when `createRepo` is set) not an
 * existing GitHub repo for the resolved owner. Retries with a fresh name
 * on collision, up to `maxAttempts` (default 20).
 *
 * Both `@sektek/generator`'s word lists and `@sektek/generator-base`'s
 * (octokit-backed) GithubClient are imported dynamically, only once
 * actually needed (a supplied `generateName`/`githubClient` skips the
 * corresponding import entirely) — this function already only runs when
 * `--dest` was omitted, and the GitHub check only when `--create-repo`
 * was given, so a plain `--dest ./foo` run touches neither.
 *
 * @param opts - Where to generate under, and how to check GitHub collisions.
 * @returns The chosen absolute destination path (not yet created on disk).
 */
export async function resolveGeneratedDestination(
  opts: ResolveGeneratedDestinationOptions,
): Promise<string> {
  const maxAttempts = opts.maxAttempts ?? 20;
  const generateName =
    opts.generateName ??
    (await import('@sektek/generator/project-name')).randomProjectName;
  const client = opts.createRepo
    ? (opts.githubClient ??
      (
        await import(
          pathToFileURL(
            resolveGeneratorPackagePath('@sektek/generator-base', '', opts.cwd),
          ).href
        )
      ).defaultGithubClient())
    : undefined;
  const auth = client
    ? { token: await client.resolveToken(opts.githubToken) }
    : undefined;

  let lastCollision: string | undefined;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const name = await generateName();
    assertSafePathSegment(name);
    const dest = resolve(opts.cwd, name);

    const collision = await findCollision(dest, name, client, auth, opts);
    if (collision) {
      lastCollision = collision;
      continue;
    }

    return dest;
  }

  // A single attempt means the name was chosen explicitly, so say exactly
  // what it collided with instead of talking about generated names.
  if (maxAttempts === 1 && lastCollision) {
    throw new Error(
      `Can't use that project name: ${lastCollision}. ` +
        'Choose a different project name.',
    );
  }

  throw new Error(
    `Could not find an available generated project name after ${maxAttempts} attempts ` +
      '(every candidate directory or GitHub repo name was already taken). ' +
      'Pass --dest explicitly to choose your own destination.',
  );
}
