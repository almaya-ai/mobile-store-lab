
let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const event = JSON.parse(input);
    const command = event?.tool_input?.command || "";

    const blockedPatterns = [
      /rm\s+-rf/,
      /^sudo\b/,
      /curl\s+.*\|\s*(sh|bash)/
    ];

    const blocked = blockedPatterns.some((pattern) => pattern.test(command));

    if (blocked) {
      console.log(JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: "Blocked by workshop hook: risky Bash command."
        }
      }));
    }
  } catch {
    process.exit(0);
  }
});