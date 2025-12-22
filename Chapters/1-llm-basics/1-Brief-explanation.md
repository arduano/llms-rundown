# LLM Basics

An LLM (Large Language Model) is a type of artificial intelligence model designed to understand and generate human-like text based on the input it receives. These models are trained on vast amounts of text data, enabling them to learn patterns, context, and nuances of language.

## Common architecture and constraints

The vast majority of LLMs have simple "input" and "output". There is no memory or state. The *entire* context must be provided as input, and the model generates output based solely on that input.

For the output, models generally generate 1 "token" at a time. Part of the LLM looks at previous output tokens, and predicts the next token. Then that token is appended to the output, and the process repeats until a stopping condition is met (like a maximum length, or a special "end" token).

![Tokens diagram](./diagrams/LLM-pipeline.excalidraw.svg)

## So where does memory come from?

Since LLMs are stateless, any "memory" or "context" must be provided as part of the input.

Input to an LLM may look like this:

```
Billed as input:
  [System instructions]
  [ENTIRE chat history so far]
  [Last user message]

    |
    V

Billed as output:
  [LLM output tokens generated one at a time]
```

You are billed for every single token used in input, every time the user sends a message. Which means you can pay for 1 message in chat history dozens of times if the user sends dozens of messages.

### Prompt caching: getting billed a bit less

Sending the ENTIRE chat history for every message is wasteful and costly. LLM providers (OpenAI, etc) designed an approach to help reduce this called "prompt caching".

If your input prompt shares common tokens with a previous prompt (must be 1:1 from the start), the provider may re-use computation for those tokens if conditions align. Cached tokens often cost 10x less than new tokens.

Here is a diagram from the [OpenAI docs](https://platform.openai.com/docs/guides/prompt-caching) illustrating this:

![Prompt caching diagram](./diagrams/openai-prompt-caching.png)

### Advanced memory

You may notice providers like OpenAI advertise "access to your company's knowledge" or "understanding you across many chats" or similar.

These are just advanced text manipulation techniques that inject relevant knowledge into the input alongside the chat history. The LLM itself doesn't get the entire memory, just snippets of text relevant to the current conversation.

There are many techniques to achieve this, but they will be covered in future chapters.
