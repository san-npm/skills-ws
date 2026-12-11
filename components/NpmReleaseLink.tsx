export default function NpmReleaseLink({ version }: { version: string }) {
  return (
    <a
      href={`https://www.npmjs.com/package/skills-ws/v/${version}`}
      className="text-xs text-text-dim underline underline-offset-2 hover:text-accent"
    >
      npm package v{version}
    </a>
  );
}
