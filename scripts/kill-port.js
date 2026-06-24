/**
 * Frees a TCP port before starting the dev server.
 * Usage: node scripts/kill-port.js 3000
 */
const { execSync } = require('child_process');

const port = String(process.argv[2] || 3000);

function killPort(targetPort) {
  if (process.platform === 'win32') {
    let output = '';
    try {
      output = execSync('netstat -ano', { encoding: 'utf8' });
    } catch (_) {
      return;
    }

    const pids = new Set();
    const portPattern = new RegExp(`:${targetPort}\\s`);

    for (const line of output.split('\n')) {
      if (!line.includes('LISTENING') || !portPattern.test(line)) continue;
      const parts = line.trim().split(/\s+/);
      const pid = parts[parts.length - 1];
      if (pid && /^\d+$/.test(pid) && pid !== '0') pids.add(pid);
    }

    for (const pid of pids) {
      try {
        execSync(`taskkill /PID ${pid} /F`, { stdio: 'ignore' });
        console.log(`Freed port ${targetPort} (stopped PID ${pid})`);
      } catch (_) {
        /* process may have already exited */
      }
    }
    return;
  }

  try {
    execSync(`lsof -ti tcp:${targetPort} | xargs kill -9`, {
      stdio: 'ignore',
      shell: true,
    });
    console.log(`Freed port ${targetPort}`);
  } catch (_) {
    /* nothing listening */
  }
}

killPort(port);
