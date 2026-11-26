import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const results = [];

function record(level, group, message) {
    results.push({ level, group, message });
}

function exists(relativePath) {
    return fs.existsSync(path.join(root, relativePath));
}

function readText(relativePath) {
    return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function checkFile(group, relativePath) {
    if (exists(relativePath)) {
        record("PASS", group, `存在：${relativePath}`);
        return true;
    }
    record("FAIL", group, `缺少：${relativePath}`);
    return false;
}

function checkContains(group, relativePath, token, label) {
    if (!exists(relativePath)) {
        record("FAIL", group, `无法校验（文件缺失）：${relativePath}`);
        return false;
    }
    const content = readText(relativePath);
    if (content.includes(token)) {
        record("PASS", group, `${label || token}`);
        return true;
    }
    record("FAIL", group, `${relativePath} 未包含 ${label || token}`);
    return false;
}

function countFiles(directory, matcher) {
    const absolute = path.join(root, directory);
    if (!fs.existsSync(absolute)) return 0;
    return fs
        .readdirSync(absolute, { withFileTypes: true })
        .flatMap((entry) => {
            const fullPath = path.join(absolute, entry.name);
            if (entry.isDirectory()) {
                return fs
                    .readdirSync(fullPath, { withFileTypes: true })
                    .map((child) => path.join(fullPath, child.name));
            }
            return [fullPath];
        })
        .filter((file) => matcher(file)).length;
}

function walk(directory) {
    const absolute = path.join(root, directory);
    if (!fs.existsSync(absolute)) return [];
    return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
        const fullPath = path.join(absolute, entry.name);
        return entry.isDirectory() ? walk(path.join(directory, entry.name)) : [fullPath];
    });
}

function checkMinimum(group, label, actual, minimum) {
    if (actual >= minimum) {
        record("PASS", group, `${label} = ${actual}（阈值 ≥ ${minimum}）`);
    } else {
        record("FAIL", group, `${label} = ${actual}（低于阈值 ${minimum}）`);
    }
}

// ---------- 1. 交付文档 ----------
const deliveryDocs = [
    "区域赛评分.md",
    "doc/交付/01-环境搭建与复现指南.md",
    "doc/交付/02-功能验收清单.md",
    "doc/交付/03-工程质量与技术架构说明.md",
    "doc/交付/04-专业贴合与创新说明.md",
];
deliveryDocs.forEach((file) => checkFile("交付文档", file));

// ---------- 2. 码道使用证明 ----------
const proofDocs = [
    "codearts_proof/README.md",
    "codearts_proof/01-全流程覆盖度证据表.md",
    "codearts_proof/02-Prompt设计与AI交互记录.md",
    "codearts_proof/03-代码生成过程记录.md",
    "codearts_proof/04-重构过程记录.md",
    "codearts_proof/05-排错过程记录.md",
    "codearts_proof/06-截图采集清单.md",
    "codearts_proof/screenshots/README.md",
];
proofDocs.forEach((file) => checkFile("码道证明材料", file));

// ---------- 3. README 章节 ----------
checkContains("README 章节", "README.md", "码道", "README 含「码道」应用总结");
checkContains("README 章节", "README.md", "codearts_proof", "README 含 codearts_proof 索引");
checkContains("README 章节", "README.md", "区域赛评分", "README 含区域赛评分入口");

// ---------- 4. 核心源码模块 ----------
const coreFiles = [
    "src/app/api/qa/chat/route.ts",
    "src/lib/api/embedding.ts",
    "src/lib/mcp/server.ts",
    "src/lib/xingyun/agent.ts",
    "src/app/api/upload/route.ts",
    "src/components/ui/CameraRecognize.tsx",
    "src/components/ui/VoiceCallDock.tsx",
    "src/components/ui/FmExperience.tsx",
    "src/components/ui/TravelReportVisuals.tsx",
    "src/lib/db/schema/index.ts",
];
coreFiles.forEach((file) => checkFile("核心模块", file));

const mcpToolFiles = [
    "add-favorite",
    "ask-question",
    "book-ticket",
    "get-spot",
    "list-routes",
    "list-spots",
    "record-visit-rating",
];
mcpToolFiles.forEach((name) => checkFile("核心模块", `src/lib/mcp/tools/${name}.ts`));

// ---------- 5. 关键实现锚点 ----------
checkContains(
    "关键实现",
    "src/app/api/qa/chat/route.ts",
    "0.7 * d.similarity + 0.3 * kw",
    "Hybrid RAG 混合重排公式",
);
checkContains("关键实现", "src/lib/mcp/server.ts", "buildMcpServer", "MCP Server 构建器");
checkContains("关键实现", "src/lib/xingyun/agent.ts", "RECOVERABLE_CODES", "星云可自愈告警集合");
checkContains("关键实现", "src/app/api/qa/chat/route.ts", "accessibilityMode", "无障碍模式注入");

// ---------- 6. 配置与脚本 ----------
checkFile("配置", ".env.example");
checkContains("配置", ".env.example", "DATABASE_URL", ".env.example 含 DATABASE_URL");
checkContains("配置", ".env.example", "EAZO_APP_ID", ".env.example 含 EAZO_APP_ID");
checkContains("配置", ".env.example", "CRON_SECRET", ".env.example 含 CRON_SECRET");

if (exists("package.json")) {
    const packageJson = JSON.parse(readText("package.json"));
    const scripts = packageJson.scripts || {};
    ["dev", "build", "lint", "verify:delivery"].forEach((name) => {
        if (scripts[name]) {
            record("PASS", "配置", `package.json 含脚本 ${name}`);
        } else {
            record("FAIL", "配置", `package.json 缺少脚本 ${name}`);
        }
    });
} else {
    record("FAIL", "配置", "缺少 package.json");
}

// ---------- 7. 规模阈值 ----------
const routeCount = walk("src/app/api").filter((file) => file.endsWith("route.ts")).length;
checkMinimum("规模", "API route 数量", routeCount, 35);

const tsxCount = walk("src").filter((file) => file.endsWith(".tsx")).length;
checkMinimum("规模", "TSX 页面/组件数量", tsxCount, 60);

const mcpToolCount = mcpToolFiles.filter((name) => exists(`src/lib/mcp/tools/${name}.ts`)).length;
checkMinimum("规模", "MCP 工具数量", mcpToolCount, 7);

// ---------- 8. 截图材料（提示级） ----------
const screenshotDir = "codearts_proof/screenshots";
const pngCount = countFiles(screenshotDir, (file) => /\.(png|jpg|jpeg)$/i.test(file));
if (pngCount >= 12) {
    record("PASS", "截图材料", `已采集截图 ${pngCount} 张`);
} else if (pngCount > 0) {
    record("WARN", "截图材料", `已采集 ${pngCount} 张，建议补齐至 12 组（见 06-截图采集清单.md）`);
} else {
    record("WARN", "截图材料", "尚未采集截图，按 codearts_proof/06-截图采集清单.md 补齐");
}

// ---------- 输出 ----------
const groups = [...new Set(results.map((item) => item.group))];
const icon = { PASS: "[PASS]", WARN: "[WARN]", FAIL: "[FAIL]" };

console.log("===================================================");
console.log("        旅行家Pro · 交付完整性自检");
console.log("===================================================");

for (const group of groups) {
    console.log(`\n--- ${group} ---`);
    for (const item of results.filter((entry) => entry.group === group)) {
        console.log(`${icon[item.level]} ${item.message}`);
    }
}

const pass = results.filter((item) => item.level === "PASS").length;
const warn = results.filter((item) => item.level === "WARN").length;
const fail = results.filter((item) => item.level === "FAIL").length;

console.log("\n===================================================");
console.log(`汇总：PASS ${pass} / WARN ${warn} / FAIL ${fail}`);
console.log("===================================================");

if (fail > 0) {
    console.log("\n存在未通过项，请按上方 FAIL 提示补齐后重跑。");
    process.exit(1);
}

console.log("\n交付材料完整性校验通过。");
if (warn > 0) {
    console.log("提示：WARN 项不阻断交付，但建议在提交前处理（尤其是截图材料）。");
}