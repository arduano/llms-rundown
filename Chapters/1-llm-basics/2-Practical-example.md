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
