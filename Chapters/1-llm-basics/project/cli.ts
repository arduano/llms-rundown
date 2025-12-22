import {
  command,
  run,
  option,
  flag,
  string,
  optional,
  subcommands,
} from "cmd-ts";
import { generateText, streamText } from "ai";
import { currentModel } from "@llms-rundown/llm-core";

const DEFAULT_PROMPT = "How many units are in a dozen?";
const DEFAULT_STREAM_PROMPT = "Explain LLM output streaming to me.";

const generateCmd = command({
  name: "generate",
  description: "Generate a response from the LLM",
  args: {
    prompt: option({
      long: "prompt",
      short: "p",
      type: optional(string),
      description: "Prompt to send to the LLM (defaults to example)",
    }),
  },
  handler: async ({ prompt }) => {
    const resolvedPrompt = prompt ?? DEFAULT_PROMPT;
    console.log(`Generating response for prompt: "${resolvedPrompt}"\n`);
    const { text } = await generateText({
      model: currentModel,
      prompt: resolvedPrompt,
    });
    console.log(text);
  },
});

const streamCmd = command({
  name: "stream",
  description: "Stream the response token-by-token",
  args: {
    prompt: option({
      long: "prompt",
      short: "p",
      type: optional(string),
      description: "Prompt to send to the LLM (defaults to streaming example)",
    }),
  },
  handler: async ({ prompt }) => {
    const resolvedPrompt = prompt ?? DEFAULT_STREAM_PROMPT;
    console.log(`Streaming response for prompt: "${resolvedPrompt}"\n`);
    const { textStream } = await streamText({
      model: currentModel,
      prompt: resolvedPrompt,
    });
    for await (const chunk of textStream) {
      process.stdout.write(chunk);
    }
    process.stdout.write("\n");
  },
});

const cmd = subcommands({
  name: "llm-demo",
  description: "Demonstrate basic and streaming LLM calls",
  version: "1.0.0",
  cmds: { generate: generateCmd, stream: streamCmd },
});

run(cmd, process.argv.slice(2));
