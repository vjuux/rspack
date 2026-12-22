import fs from "node:fs";
import path from "node:path";

export default {
	afterExecute(options) {
		const bundle = fs.readFileSync(
			path.join(options.output.path, "bundle0.js"),
			"utf-8",
		);
		expect(bundle).toMatchFileSnapshotSync(
			path.join(import.meta.dirname, "__snapshot__", "bundle0.js.txt"),
		);
	},
};
