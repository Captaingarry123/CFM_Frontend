const command = process.argv[2];

const commands = {
  start: {
    script: "react-scripts/scripts/start",
    env: { GENERATE_SOURCEMAP: "false" },
  },
  build: {
    script: "react-scripts/scripts/build",
    env: {
      CI: "false",
      GENERATE_SOURCEMAP: "false",
      ESLINT_NO_DEV_ERRORS: "true",
    },
  },
};

const selectedCommand = commands[command];

if (!selectedCommand) {
  throw new Error(`Unsupported react-scripts command: ${command}`);
}

Object.assign(process.env, selectedCommand.env);
require(selectedCommand.script);
