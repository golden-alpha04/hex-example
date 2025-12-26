import fs, { write } from "fs";
import { dataFormatter } from "./lib";
import { createInterface } from "readline";
import { removeFile } from "./lib";

const fileUrl = "./data/enc.dt";
const fileDest = "./data/dec.dt";

async function processLineByLine() {
  removeFile(fileDest);

  const fileStream = fs.createReadStream(fileUrl, "ascii");
  const writeStream = fs.createWriteStream(fileDest, { flags: "a", encoding: 'ascii' });
  const rl = createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  // Note: we use the crlfDelay option to recognize all instances of CR LF
  // ('\r\n') in input.txt as a single line break.
  let i = 0;
  for await (const line of rl) {
    i++;
    // Each line in input.txt will be successively available here as `line`.
    const dec = dataFormatter.decrypt(line);
    writeStream.write(dec);
    writeStream.write('\n')
  }
  writeStream.end();
}

processLineByLine().then(() => {
  console.log("[Info] Exit!");
});

// console.log (dataFormatter.decrypt('N{qwok'))

// const data = fs.readFileSync('./data/test.dt', 'utf8');
// fs.read
// console.log('[Read file]', data);

// const ba = tryout(data);
// console.log('[BA]', ba);
