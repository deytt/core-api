const jsLog = require("js-logger");

const level = 'info';
jsLog.useDefaults({ defaultLevel: jsLog[level] });

const logger = {

  debug: (...messages) => {
    jsLog.debug("💡", ...messages);
  },

  error: (...messages) => {
    jsLog.error("❌", ...messages);
  },

  info: (...messages) => {
    jsLog.info("✅", ...messages);
  },

  log: (...messages) => {
    jsLog.info(...messages);
  },

  raw: (...messages) => {
    const message = messages.join("");
    process.stdout.write(message);
  },

  warn: (...message) => {
    jsLog.warn("⚠️", ...message);
  },
};

module.exports = logger;
