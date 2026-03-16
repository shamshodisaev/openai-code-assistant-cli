#!/usr/bin/env node

import "dotenv/config";
import OpenAI from "openai";
import chalk from "chalk";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { generateOutput } from "./generate-output.js";

marked.use(markedTerminal({}) as any);

const client = new OpenAI();
const { id: conversationId } = await client.conversations.create({});

// conversation history
// guardrails
// documentation
// interface
// commands
// add debug env variable for usage token limit monitoring
// process interruption

const abortController = new AbortController();
let isProcessingRequest = false;

console.log(
  "Hello! How I can assist you today? Is there something specific you need help with?",
);
console.log(marked("__Input prompt:__"));

process.stdin.on("data", (chunk) => {
  const input = chunk.toString();

  if (isProcessingRequest) {
    console.log(marked("interrupted"));
    abortController.abort();
  }

  if (input.trim()) {
    console.log(chalk.cyan("received:") + " " + chunk.toString());

    generateOutput({
      input,
      conversationId,
      signal: abortController.signal,
    })
      .then((result) => {
        if (result) {
          console.log(`\r${marked(result)}`);
        }
      })
      .finally(() => {
        isProcessingRequest = false;
      });
  } else {
    console.log(marked("__Input prompt:__"));
  }
});
