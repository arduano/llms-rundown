# Practical example

Using Vercel's AI SDK with typescript, a simple "call" to an LLM looks like this:

```typescript
import { generateText } from 'ai';

const { text } = await generateText({
  model: 'openai/gpt-5',
  prompt: 'How many units in a dozen?',
});

console.log(text); // "A dozen is equal to 12 units."
```

## Streaming output

You've seen how LLMs generate output one token at a time. Here's how we can replicate that in code ourselves:

```typescript
import { streamText } from 'ai';

const { textStream } = await streamText({
  model: 'openai/gpt-5',
  prompt: 'Explain LLM output streaming to me',
});

for await (const textPart of textStream) {
  // Send each token to your console as it arrives
  process.stdout.write(textPart);
}
```

This code will print each token to the console as it arrives, simulating a streaming experience.

## Image-based prompting

Most frontier models also accept multimodal inputs, meaning they can reason about a text prompt and companion image in the same request. The core logic looks like this:

```typescript
import * as fs from 'fs';
import { streamText } from 'ai';

const imageData = await fs.promises.readFile('./prompt-image.png');

const { text } = await generateText({
  model: 'openai/gpt-5',
  prompt: [
    {
      role: 'user',
      content: [
        { type: 'text', text: 'Please explain the historical context of this image.' },
        { type: 'image', image: imageData },
      ],
    },
  ],
});

console.log(text); // "... [model's explanation based on image] ..."
```

You can run the CLI version with `pnpm ts-node project/cli.ts image --image ./prompt-image.png --prompt "Explain the historical context of this image"`. The model receives both the descriptive text and the binary image data, allowing it to ground its response in specific visual details.
