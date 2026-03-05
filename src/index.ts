import fs, { createReadStream } from "fs";
import { dataFormatter } from "./lib";
import { createInterface } from "readline";

const fileUrl = "./data/test.dt";

async function processLineByLine() {
  const fileStream = createReadStream(fileUrl, 'ascii');

  const rl = createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.
  let i = 0;
  for await (const line of rl) {
    i ++;
    // Each line in input.txt will be successively available here as `line`.
    const enc = dataFormatter.encrypt(line);
    const dec = dataFormatter.decrypt(enc);
    console.log(`[Info] ${i}  ${line == dec} <---> '${enc}' , '${line}',  '${dec}'`);
  }
}

processLineByLine().then(() => {
  console.log("[Info] Exit!");
});

