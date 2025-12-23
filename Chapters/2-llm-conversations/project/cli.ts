import { command, run, option, string, subcommands } from "cmd-ts";
import { generateText, streamText, type LanguageModelUsage } from "ai";
import { currentModel } from "@llms-rundown/llm-core";
import { createInterface } from "readline";

const SYSTEM_PROMPT = "You are a helpful assistant.";
const DEFAULT_SINGLE_PROMPT = "How does this CLI keep track of conversations?";

type Role = "system" | "user" | "assistant";
type Message = {
  role: Role;
  content: string;
};

const history: Message[] = [{ role: "system", content: SYSTEM_PROMPT }];

function printUsageSummary(usage?: LanguageModelUsage): void {
  if (!usage) {
    console.log("Usage > unavailable\n");
    return;
  }

  const parts = [
    `input ${usage.inputTokens ?? "n/a"}`,
    `output ${usage.outputTokens ?? "n/a"}`,
    `total ${usage.totalTokens ?? "n/a"}`,
  ];

  if (typeof usage.reasoningTokens === "number") {
    parts.push(`reasoning ${usage.reasoningTokens}`);
  }
  if (typeof usage.cachedInputTokens === "number") {
    parts.push(`cached-input ${usage.cachedInputTokens}`);
  }

  console.log(`Usage > ${parts.join(", ")}\n`);
}

const askOnceCmd = command({
  name: "ask-once",
  description:
    "Send a single prompt without storing it in the in-memory conversation history.",
  args: {
    prompt: option({
      long: "prompt",
      short: "p",
      description: "Question to ask the assistant",
      type: string,
      defaultValue: () => DEFAULT_SINGLE_PROMPT,
    }),
  },
  handler: async ({ prompt }) => {
    console.log(`Asking once: "${prompt}"\n`);
    const { text } = await generateText({
      model: currentModel,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });
    console.log(text);
  },
});

const chatCmd = command({
  name: "chat",
  description:
    "Interactive chat loop: read user input from stdin, call the model with full history, and stream replies until exit.",
  args: {},
  handler: async () => {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const askQuestion = () =>
      new Promise<string>((resolve) => rl.question("You: ", resolve));

    console.log(
      'Interactive chat started. Type "exit" or press Ctrl+C to quit.'
    );

    try {
      while (true) {
        const userInput = (await askQuestion()).trim();
        if (!userInput) {
          continue;
        }

        history.push({ role: "user", content: userInput });
        const streamResult = await streamText({
          model: currentModel,
          messages: history,
        });

        process.stdout.write("Assistant > ");
        let assistantText = "";
        for await (const chunk of streamResult.textStream) {
          process.stdout.write(chunk);
          assistantText += chunk;
        }
        process.stdout.write("\n");

        const usage = await streamResult.totalUsage.catch(() => undefined);
        printUsageSummary(usage);

        history.push({ role: "assistant", content: assistantText });
      }
    } finally {
      rl.close();
    }
  },
});

const cmd = subcommands({
  name: "llm-conversation-demo",
  description:
    "Demonstrate in-memory LLM conversations with single-shot and streaming calls",
  version: "1.0.0",
  cmds: {
    "ask-once": askOnceCmd,
    chat: chatCmd,
  },
});

run(cmd, process.argv.slice(2));
