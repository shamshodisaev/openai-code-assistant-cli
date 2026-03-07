import inquirer from "inquirer";

export const logOutputIteratively = (input: string) => {
  let index = 1;

  const intervalTimeout = setInterval(() => {
    process.stdout.write("\r");
    process.stdout.write(" ".repeat(40));
    process.stdout.write(`\r${input}${".".repeat(index)}`);
    index++;
    if (index > 3) {
      index = 1;
    }
  }, 500);

  return intervalTimeout;
};

type Option = {
  value: string;
  name: string;
};
export async function selectOption(options: Option[]) {
  const { choice } = await inquirer.prompt([
    {
      type: "list",
      name: "choice",
      message: "Pick an action:",
      choices: options,
    },
  ]);

  return choice;
}
