import { readFileSync, existsSync as fileExists } from "fs";

interface StopHookInput {
  conversation_id: string;
  status: "completed" | "aborted" | "error";
  loop_count: number;
}

const MAX_ITERATIONS = 10;
const tasksPath = "TASKS.md";

const input: StopHookInput = await Bun.stdin.json();
const noFollowup = JSON.stringify({});

const stopLoop = () => {
  console.log(noFollowup);
  process.exit(0);
};

const getFollowup = () => {
  const content = readFileSync(tasksPath, "utf-8");
  const completedTasks = (content.match(/- \[x\]/gi) || []).length;
  const remainingTasks = (content.match(/- \[ \]/g) || []).length;
  const totalTasks = completedTasks + remainingTasks;

  if (remainingTasks > 0) {
    return `[${completedTasks}/${totalTasks} done] ${remainingTasks} tasks remain. Delegate to /implementer to continue.`;
  }
  return null;
};

if (
  input.status === "completed" &&
  input.loop_count < MAX_ITERATIONS &&
  fileExists(tasksPath)
) {
  const followup = getFollowup();
  if (followup) {
    console.log(JSON.stringify({ followup_message: followup }));
  } else {
    stopLoop();
  }
} else {
  stopLoop();
}
