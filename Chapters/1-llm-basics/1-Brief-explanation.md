# LLM Basics

An LLM (Large Language Model) is a type of artificial intelligence model designed to understand and generate human-like text based on the input it receives. These models are trained on vast amounts of text data, enabling them to learn patterns, context, and nuances of language.

## Common architecture and constraints

The vast majority of LLMs have simple "input" and "output". There is no memory or state. The *entire* context must be provided as input, and the model generates output based solely on that input.

For the output, models generally generate 1 "token" at a time. Part of the LLM looks at previous output tokens, and predicts the next token. Then that token is appended to the output, and the process repeats until a stopping condition is met (like a maximum length, or a special "end" token).

![Tokens diagram](./diagrams/LLM-pipeline.excalidraw.svg)

## Historical context

To truly understand why LLMs are designed like this, it's useful to understand how we got to this point.

### The first breakthrough: OpenAI's GPT 2/3

The first model to demonstrate real "intelligence" that started all this was OpenAI's GPT 2, followed by GPT 3. These models were "trained on the internet" where they tried to predict the next token on the internet given previous tokens from internet data.

This primitive approach was enough to demonstrate the potential of language models, but didn't inherently allow for "conversations" or "following instructions" well.

The model would just predict the next token based on what it had seen during training, which meant it could generate plausible-sounding text, but often lacked coherence or relevance to specific tasks.

### The second breakthrough: InstructGPT and ChatGPT

To make LLMs more useful, OpenAI introduced InstructGPT, which fine-tuned GPT 3 using human feedback to better follow instructions. This was a significant step towards making LLMs more interactive and task-oriented.

Building on this, ChatGPT was developed as a conversational model that could maintain context over multiple exchanges, making it feel more like a real conversation.

This was developed using Reinforcement Learning from Human Feedback (RLHF), where human trainers provided conversations and ranked model outputs to guide the model towards more desirable responses.

The model still takes the entire chat history as input, but is better at generating relevant and coherent responses based on that history.

### Scaling reinforcement learning: GPT 4 and beyond

By the time we reached GPT-4, it was clear that the models are smart enough to judge the quality of their own outputs to some extent. This allowed for scaling up the reinforcement learning process using AI feedback instead of human feedback, enabling the training of even larger and more capable models.

The majority of modern LLMs use complex AI-curated datasets and self-improvement techniques to refine their outputs, leading to the sophisticated models we see today.

### Image and multimodal models

While the initial LLMs focused solely on text, recent advancements have led to the development of multimodal models that can process and generate not just text, but also images and other data types.

The approach is fairly simple: Text is represented as tokens, so we can just convert images or audio into tokens as well with a special secondary model. If the secondary model is trained together with the main LLM, the LLM can learn to interpret and generate content across multiple modalities.

Although this is a very crude generalization, the idea of simple "tokens in -> tokens out" remains the same.

### Reasoning models

Starting with OpenAI's o1 model and soon after the DeepSeek R1 model, we saw the introduction of "reasoning" models that can "reason" about their answer before writing its final response. These models typically generate intermediate "thought" tokens that help them break down complex problems into simpler steps, improving their ability to handle tasks that require logical reasoning or multi-step problem-solving.

There are many approaches to train such models, but a lot of it boils down to reinforcement learning techniques that reward the model for generating useful intermediate steps. If the model got a correct answer when thinking about a problem, then the intermediate steps are likely useful.


