import inquirer from "inquirer";

export const logThinkProcess = () => {
  let index = 1;

  const intervalTimeout = setInterval(() => {
    process.stdout.write("\r");
    process.stdout.write(" ".repeat(40));
    process.stdout.write(`\rthinking${".".repeat(index)}`);
    index++;
    if (index > 3) {
      index = 1;
    }
  }, 1000);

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
