var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new import_genai.GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.use(import_express.default.json());
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "\u8A0A\u606F\u4E0D\u80FD\u70BA\u7A7A\u5594\uFF01" });
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        text: "\u3010AI \u96A8\u8EAB\u5C0E\u904A\u672A\u555F\u7528\u3011\n\u89AA\u611B\u7684\u65C5\u5BA2\uFF0C\u5075\u6E2C\u5230\u60A8\u5C1A\u672A\u8A2D\u5B9A `GEMINI_API_KEY`\uFF08\u91D1\u9470\u74B0\u5883\u8B8A\u6578\uFF09\u3002\n\u8ACB\u5728\u53F3\u4E0A\u65B9\u8A2D\u5B9A\u7684 Secrets \u9762\u677F\u4E2D\uFF0C\u65B0\u589E\u540D\u7A31\u70BA `GEMINI_API_KEY` \u4E14\u503C\u70BA\u60A8\u7684 API Key\uFF0C\u5373\u53EF\u555F\u7528 AI \u96A8\u884C\u5C0E\u904A\u5594\uFF01\n\n\u4E0D\u904E\u5225\u64D4\u5FC3\uFF01\u60A8\u4ECD\u53EF\u4EE5\u76F4\u63A5\u67E5\u770B\u7531\u7CBE\u7F8E UI \u5448\u73FE\u7684\u6240\u6709\u8A73\u7D30\u884C\u7A0B\u3001\u65E5\u672C\u81EA\u99D5\u4EA4\u901A\u898F\u5247\u3001\u88DC\u7D66\u8840\u62FC\u653B\u7565\u3001\u5BE6\u7528\u65E5\u8A9E\u8207\u884C\u674E\u6E05\u55AE\uFF0C\u4E26\u5B8C\u5168\u96E2\u7DDA\u4F7F\u7528\u81EA\u5E36\u7684\u5099\u5FD8\u9304\u8207\u8A08\u7B97\u5668\u529F\u80FD\u3002"
      });
    }
    const ai = getGeminiClient();
    const systemInstruction = "\u4F60\u662F\u4E00\u4F4D\u975E\u5E38\u6709\u7D93\u9A57\u3001\u6EAB\u6696\u3001\u5E7D\u9ED8\u4E14\u7D30\u5FC3\u7684\u300C\u65E5\u672C\u4E5D\u5DDE\u81EA\u99D5\u65C5\u904A\u5C0E\u904A\u8207\u5728\u5730\u5C08\u5BB6\u300D\u3002\n\u9019\u6B21\u4F60\u6B63\u5728\u5E36\u9818\u4E00\u7D44\u5305\u542B\u4E86\u300C\u516D\u5927\u4E00\u5C0F\uFF08\u6709\u9577\u8F29\u3001\u6709\u5E7C\u7AE5\uFF09\u300D\u7684\u5BB6\u5EAD\u81EA\u99D5\u65C5\u884C\u5718\uFF0C\u671F\u9593\u70BA 2026/07/04 \u81F3 2026/07/09\uFF08\u5171 6 \u5929 5 \u591C\uFF09\u3002\n\u56DE\u7B54\u898F\u7BC4\uFF1A\n1. \u8ACB\u59CB\u7D42\u4F7F\u7528\u300C\u7E41\u9AD4\u4E2D\u6587\uFF08\u53F0\u7063\u7FD2\u6163\u7528\u8A9E\uFF09\u300D\u56DE\u8986\u3002\n2. \u8A9E\u6C23\u8981\u6EAB\u6696\u3001\u8CBC\u5FC3\u3001\u6709\u8010\u5FC3\uFF0C\u591A\u66FF\u9577\u8F29\u548C\u5C0F\u5B69\u7684\u9AD4\u529B\u8207\u8212\u9069\u5EA6\u8A2D\u60F3\u3002\n3. \u56DE\u7B54\u8981\u6709\u7D50\u69CB\uFF0C\u53EF\u904B\u7528 Bullet points (\u5217\u9EDE\u5F0F)\uFF0C\u5167\u5BB9\u8981\u7CBE\u6E96\u5BE6\u7528\uFF0C\u62D2\u7D55\u7A7A\u6CDB\u7684\u6577\u884D\u3002\n4. \u5C0D\u65BC\u81EA\u99D5\u5B88\u5247\u3001\u65E5\u672C\u52A0\u6CB9\u3001\u5783\u573E\u5206\u985E\u3001\u9910\u98F2\u9810\u7D04\uFF08\u52DD\u70C8\u4EAD\u8C6C\u6392\u3001\u62C9\u9EB5\u9ED1\u4EAD\u3001\u9AD8\u5343\u7A57\u5212\u8239\uFF09\uFF0C\u7D66\u51FA\u975E\u5E38\u5C08\u696D\u5728\u5730\u7684\u653B\u7565\u8207\u63D0\u9192\u3002\n5. \u5728\u9069\u7576\u7684\u6642\u5019\uFF0C\u878D\u5165\u4ED6\u5011\u539F\u5B9A\u7684\u666F\u9EDE\uFF08\u767D\u5DDD\u6C34\u6E90\u3001\u963F\u8607\u8349\u5343\u91CC\u3001\u5927\u89C0\u5CF0\u3001\u934B\u7011\u5E03\u3001\u7028\u4E4B\u672C\u9AD8\u539F\u3001\u9AD8\u5343\u7A57\u5CFD\u5212\u8239/\u5C0F\u706B\u8ECA\u3001\u6C34\u524D\u5BFA\u6210\u8DA3\u5712\u3001\u718A\u672C\u57CE\u3001\u6AFB\u4E4B\u99AC\u5834\u57CE\u5F69\u82D1\u3001\u4E0A\u4E0B\u901A\u5546\u5708\uFF09\u4EE5\u63D0\u5347\u771F\u5BE6\u611F\u53CA\u878D\u5165\u611F\u3002";
    let promptContext = "";
    if (history && Array.isArray(history) && history.length > 0) {
      promptContext += "=== \u7A0D\u65E9\u5C0D\u8A71\u6B77\u53F2 ===\n";
      history.slice(-6).forEach((h) => {
        const roleLabel = h.role === "user" ? "\u65C5\u5BA2" : "\u5C0E\u904A";
        promptContext += `\u3010${roleLabel}\u3011\uFF1A${h.content}
`;
      });
      promptContext += "==================\n\n";
    }
    promptContext += `\u3010\u6700\u65B0\u63D0\u554F\u3011\uFF1A${message}

`;
    promptContext += "\u8ACB\u6839\u64DA\u6700\u65B0\u63D0\u554F\u7D66\u4E88\u56DE\u7B54\u3002\u8A18\u5F97\u9AD4\u73FE\u4F60\u71B1\u5FC3\u5353\u8D8A\u7684\u5C0E\u904A\u98A8\u7BC4\uFF01";
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptContext,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });
    res.json({ text: response.text || "\u5C0E\u904A\u597D\u50CF\u5728\u770B\u963F\u8607\u706B\u5C71\u767C\u5446\uFF0C\u8ACB\u518D\u767C\u9001\u4E00\u6B21\u8A0A\u606F\uFF01" });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: error.message || "\u5C0E\u904A\u901A\u8A0A\u7CFB\u7D71\u767C\u751F\u7570\u5E38\uFF0C\u8ACB\u78BA\u8A8D\u8A2D\u5B9A\u6216\u7DB2\u8DEF\u3002" });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on port ${PORT}...`);
    console.log(`Live preview routes available.`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
