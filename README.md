# Spey Project

## Project Description
Spey is an advanced agent-based system designed to facilitate automated task management through specialized agents. These agents include Customer Triage, Manager, Reviewer, and Supervisor, each handling specific operational domains like customer inquiry triage, task management, review processes, and supervision. Spey leverages OpenAI models to enhance automation and intelligence in handling workflows.

## Setup Instructions
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Environment Configuration:
   - Create a `.env` file in the root directory (if not existing).
   - Set the following environment variables:
     - `OPENAI_MODEL_NAME`: (Optional) OpenAI model to use. Defaults to `gpt-3.5-turbo` if unspecified.
     - `AGENT_WORKSPACE_ROOT`: (Optional) Path to the workspace root directory. Defaults to current working directory.

## Running Instructions
Run the system using:
```bash
npm start
```

### Development vs Production
- In development, you can run agents individually or in watch mode for rapid feedback (setup as needed).
- Production mode runs the integrated system with all agents collaborating.

## Typical Workflow Example with Agents
- Customer Triage Agent receives and categorizes incoming customer requests.
- Manager Agent allocates tasks and resources based on triage results.
- Reviewer Agent audits completed tasks for quality assurance.
- Supervisor Agent oversees overall system health and performance.

## Key Configuration Constants (src/config.ts)
- `OPENAI_MODEL_NAME`: Specifies the AI model name, defaults to "gpt-3.5-turbo" if not set.
- `WORKSPACE_ROOT`: Absolute path to the project workspace root, defaulting to the current working directory, configurable via `AGENT_WORKSPACE_ROOT`.

## Dependencies
Spey uses key dependencies including:
- `dotenv`: To load environment variables.
- `OpenAI API Client` (assumed, based on usage): For interacting with OpenAI models.
- Various utilities for file handling and workspace management.

Feel free to explore the source codes under `src/` folder to understand the implementation details of each component.
