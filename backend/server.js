const path = require("node:path")
const { pathToFileURL } = require("node:url")

// Mantém a entrada usada por quem inicia o backend com node server.js.
const cli = require.resolve("json-server/lib/bin.js")
process.argv = [process.execPath, cli, path.join(__dirname, "db.json"), "--port", process.env.PORT || "3001"]
import(pathToFileURL(cli).href)
