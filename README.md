# openai-code-assistant

## Overview

openai-code-assistant is a private command-line interface (CLI) tool that leverages OpenAI models by orchestrating AI agents to accomplish complex tasks such as code reviewing, generating documentation, refactoring, and providing intelligent assistance through AI models.

The tool enables developers to interactively harness the power of OpenAI in their terminal workflows.

## Installation

You can install openai-code-assistant either globally or as a dependency in your project.

### Global Installation

```bash
npm install -g openai-code-assistant
```

This allows you to run the CLI tool anywhere on your system using the command:

```bash
openai-code-assistant
```

### Local Installation

Install openai-code-assistant as a dependency in your project's directory:

```bash
npm install openai-code-assistant
```

## Usage

1. Navigate to your project directory:

```bash
cd ./my-project
```

2. Run the CLI tool:

- If installed globally:

```bash
openai-code-assistant
```

- If installed locally:

```bash
npx openai-code-assistant
```

## Prerequisites

- Node.js installed (recommended version 16 or later).
- OpenAI API key set in your environment variables as `OPENAI_API_KEY`.
- Optionally, specify the OpenAI model name using the environment variable `OPENAI_MODEL_NAME`. Defaults to `gpt-3.5-turbo` if not set.

## Privacy

This project is private and intended for internal use.

## License

Private use only. Not for public distribution.
