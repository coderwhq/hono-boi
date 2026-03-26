import { createWriteStream } from "fs";

const stream = createWriteStream("logs/app.log", { flags: "a" });

export const logFn = (str: string, ...rest: string[]) => {
  const line = [str, ...rest].join(" ");
  console.log(line);
  stream.write(line + "\n");
};
