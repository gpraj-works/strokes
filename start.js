const { spawn } = require("child_process");

const isWindows = process.platform === "win32";

const processes = [
	{ name: "server", color: "\x1b[36m", command: "npm --prefix server start" },
	{ name: "client", color: "\x1b[35m", command: "npm --prefix client run dev" },
];

const reset = "\x1b[0m";
const children = [];
let shuttingDown = false;

function prefixStream(stream, target, label) {
	let buffer = "";
	stream.on("data", (chunk) => {
		buffer += chunk.toString();
		const lines = buffer.split(/\r?\n/);
		buffer = lines.pop() ?? "";
		for (const line of lines) {
			target.write(`${label} ${line}\n`);
		}
	});
	stream.on("end", () => {
		if (buffer.length > 0) {
			target.write(`${label} ${buffer}\n`);
			buffer = "";
		}
	});
}

function killChild(child) {
	if (!child || child.exitCode !== null || child.killed) return;
	if (isWindows) {
		spawn(`taskkill /pid ${child.pid} /t /f`, {
			shell: true,
			stdio: "ignore",
		});
	} else {
		try {
			process.kill(-child.pid, "SIGTERM");
		} catch {
			// Process already exited.
		}
	}
}

function shutdown(code = 0) {
	if (shuttingDown) return;
	shuttingDown = true;
	for (const child of children) {
		killChild(child);
	}
	setTimeout(() => process.exit(code), 300);
}

for (const proc of processes) {
	const label = `${proc.color}[${proc.name}]${reset}`;
	const child = spawn(proc.command, {
		shell: true,
		detached: !isWindows,
		env: { ...process.env, FORCE_COLOR: "1" },
		stdio: ["ignore", "pipe", "pipe"],
	});

	children.push(child);
	prefixStream(child.stdout, process.stdout, label);
	prefixStream(child.stderr, process.stderr, label);

	child.on("error", (err) => {
		process.stderr.write(`${label} Failed to start: ${err.message}\n`);
		shutdown(1);
	});

	child.on("exit", (code, signal) => {
		if (!shuttingDown) {
			const detail = signal ? `signal ${signal}` : `code ${code}`;
			process.stdout.write(`${label} Exited with ${detail}\n`);
			if (code !== 0) shutdown(code ?? 1);
		}
	});
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
