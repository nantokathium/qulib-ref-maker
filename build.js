import { readFile, writeFile } from "node:fs/promises"

const TGT_FILE = "./main.js";
const DEST_FILE = "./dist/bookmarklet.js"

/**
 * 改行やインデントを消去したあと、bookmarkletとして使用できるようにjavascript:プレフィックスをくっつけて出力する。
 */
async function main() {
	const content = (await readFile(TGT_FILE, { encoding: "utf-8" }))
		.replaceAll(/^[\s\t]+/gm, "")
		.replace(/[\r\n]+/g, "");
	await writeFile(DEST_FILE, "javascript:" + content);
}

main().catch(e => {
	console.log("An error occurred. " + e);
})
