import fs, { createReadStream } from "fs";
import { tryout, ba2string } from "./lib";
import { createInterface } from "readline";

const fileUrl = "./data/test.dt";

async function processLineByLine() {
  const fileStream = createReadStream(fileUrl);

  const rl = createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.

  for await (const line of rl) {
    // Each line in input.txt will be successively available here as `line`.
    console.log(`Line from file: ${ba2string(tryout(line))}`);
  }
}

processLineByLine().then(() => {
  console.log("[Info] Exit!");
});

// const data = fs.readFileSync('./data/test.dt', 'utf8');
// fs.read
// console.log('[Read file]', data);

// const ba = tryout(data);
// console.log('[BA]', ba);
