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
import * as fs from "fs";

const DEFAULT_PROMPT = "How many units are in a dozen?";
const DEFAULT_STREAM_PROMPT = "Explain LLM output streaming to me.";
const DEFAULT_IMAGE_PATH = "./prompt-image.png";
const DEFAULT_IMAGE_TEXT =
  "Please explain the historical context of this image to me";

const generateCmd = command({
  name: "generate",
  description: "Generate a response from the LLM",
  args: {
    prompt: option({
      long: "prompt",
      short: "p",
      type: string,
      description: "Prompt to send to the LLM (defaults to example)",
      defaultValue: () => DEFAULT_PROMPT,
    }),
  },
  handler: async ({ prompt }) => {
    console.log(`Generating response for prompt: "${prompt}"\n`);
    const { text } = await generateText({
      model: currentModel,
      prompt: prompt,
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
      type: string,
      description: "Prompt to send to the LLM (defaults to streaming example)",
      defaultValue: () => DEFAULT_STREAM_PROMPT,
    }),
  },
  handler: async ({ prompt }) => {
    console.log(`Streaming response for prompt: "${prompt}"\n`);
    const { textStream } = await streamText({
      model: currentModel,
      prompt: prompt,
    });
    for await (const chunk of textStream) {
      process.stdout.write(chunk);
    }
    process.stdout.write("\n");
  },
});

const imageCmd = command({
  name: "image",
  description: "Send an image and prompt to the LLM",
  args: {
    image: option({
      long: "image",
      short: "i",
      type: string,
      description: "Path to the image file (defaults to ./prompt-image.png)",
      defaultValue: () => DEFAULT_IMAGE_PATH,
    }),
    prompt: option({
      long: "prompt",
      short: "p",
      type: string,
      description:
        "Text prompt for the image (defaults to historical context prompt)",
      defaultValue: () => DEFAULT_IMAGE_TEXT,
    }),
  },
  handler: async ({ image, prompt }) => {
    console.log(`Sending image "${image}" with prompt: "${prompt}"\n`);

    const imageData = await fs.promises.readFile(image);

    const { textStream } = await streamText({
      model: currentModel,
      prompt: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image", image: imageData },
          ],
        },
      ],
    });

    for await (const chunk of textStream) {
      process.stdout.write(chunk);
    }
  },
});

const cmd = subcommands({
  name: "llm-demo",
  description: "Demonstrate basic and streaming LLM calls",
  version: "1.0.0",
  cmds: { generate: generateCmd, stream: streamCmd, image: imageCmd },
});

run(cmd, process.argv.slice(2));
