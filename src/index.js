export function buildGreeting(name = "Whim") {
  const normalizedName = String(name).trim();
  const displayName = normalizedName.length > 0 ? normalizedName : "Whim";

  return `Hello from ${displayName}. Your sandbox repo is ready.`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(buildGreeting(process.argv[2]));
}
