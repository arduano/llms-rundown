## Conversation AI in the simplest possible form (in-memory history)

A “conversation” with an LLM is just repeated calls where you pass **the full message history** each time. The model does not retain state between calls; you supply the state by resending prior messages.

### 1) Define the message shape and create an in-memory history

```ts
type Role = 'system' | 'user' | 'assistant';

type Message = {
  role: Role;
  content: string;
};

// The entire conversation lives here (in memory).
const history: Message[] = [
  { role: 'system', content: 'You are a helpful assistant.' },
];
```

### 2) Single-shot call (no history mutation)

This version is convenient when you just want a response and don’t care about storing it.

```ts
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';

async function askOnce(userText: string): Promise<string> {
  const { text } = await generateText({
    model: openai('gpt-5'),
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: userText },
    ],
  });

  return text;
}
```

### 3) Conversation (non-streaming): mutate history, then call using history

Here, history is the source of truth. We append the user message first, call the model using `history`, then append the assistant reply.

```ts
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';

async function sendNonStreaming(userText: string): Promise<void> {
  // 1) Store the user message
  history.push({ role: 'user', content: userText });

  // 2) Call the model with the full conversation history
  const { text: assistantText } = await generateText({
    model: openai('gpt-5'),
    messages: history,
  });

  // 3) Store the assistant reply
  history.push({ role: 'assistant', content: assistantText });

  console.log(assistantText);
}
```

### 4) Conversation (streaming): stream tokens, then store the final reply

This is the complete minimal version: **in-memory history + streaming output + stored assistant message**.

```ts
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

type Role = 'system' | 'user' | 'assistant';
type Message = { role: Role; content: string };

const history: Message[] = [
  { role: 'system', content: 'You are a helpful assistant.' },
];

async function send(userText: string): Promise<void> {
  // 1) Store the user message
  history.push({ role: 'user', content: userText });

  // 2) Call the model with the full message history (conversation context)
  const { textStream } = await streamText({
    model: openai('gpt-5'),
    messages: history,
  });

  // 3) Stream tokens and accumulate final assistant text
  let assistantText = '';
  for await (const chunk of textStream) {
    process.stdout.write(chunk);
    assistantText += chunk;
  }
  process.stdout.write('\n');

  // 4) Store the assistant message
  history.push({ role: 'assistant', content: assistantText });
}

// Example usage
await send('Hi. Who are you?');
await send('Summarize what I just asked you in one sentence.');
```

If you want, I can add one more tiny block showing how to print the current `history` so readers can see exactly what is being sent each turn.
