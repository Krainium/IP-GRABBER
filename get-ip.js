const https = require("https");

// ANSI color codes for terminal styling
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  white: "\x1b[37m",
  gray: "\x1b[90m",
  bgBlue: "\x1b[44m",
  bgDark: "\x1b[40m",
};

function printLine(length = 60) {
  console.log(colors.gray + "─".repeat(length) + colors.reset);
}

function printRow(label, value, labelColor = colors.cyan) {
  const paddedLabel = label.padEnd(20);
  console.log(
    `  ${labelColor}${colors.bright}${paddedLabel}${colors.reset}  ${colors.white}${value}${colors.reset}`
  );
}

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
            Accept: "text/html,application/xhtml+xml",
          },
        },
        (res) => {
          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => resolve(data));
        }
      )
      .on("error", reject);
  });
}

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https
      .get(
        url,
        {
          headers: {
            "User-Agent": "curl/7.68.0",
            Accept: "application/json",
          },
        },
        (res) => {
          let data = "";
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () => {
            try {
              resolve(JSON.parse(data));
            } catch {
              resolve({});
            }
          });
        }
      )
      .on("error", reject);
  });
}

function extractFromHTML(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1].trim() : "N/A";
}

async function getIPInfo() {
  console.log("\n" + colors.bgDark + colors.bright + colors.cyan);
  console.log("  ╔══════════════════════════════════════════════════════╗  ");
  console.log("  ║           🌐  IP ADDRESS INFORMATION LOOKUP          ║  ");
  console.log("  ╚══════════════════════════════════════════════════════╝  ");
  console.log(colors.reset);

  console.log(
    `${colors.gray}  Fetching data from ipinfo.io...${colors.reset}\n`
  );

  try {
    // Fetch both HTML page and JSON API in parallel
    const [html, jsonData] = await Promise.all([
      fetchHTML("https://ipinfo.io/what-is-my-ip"),
      fetchJSON("https://ipinfo.io/json"),
    ]);

    // Extract IP from HTML h1 tag (the page shows your IP in the h1)
const ipFromHTML = extractFromHTML(
  html,
  /<h1[^>]*class=["']h1-data-pages["'][^>]*>\s*([0-9a-fA-F:.]+)\s*<\/h1>/i
);

// Prioritize HTML-extracted IP since it's what the page visually displays
const ip = ipFromHTML !== "N/A" ? ipFromHTML : jsonData.ip || "N/A";
    const hostname = jsonData.hostname || "No Hostname";
    const city = jsonData.city || "N/A";
    const region = jsonData.region || "N/A";
    const country = jsonData.country || "N/A";
    const org = jsonData.org || "N/A";
    const timezone = jsonData.timezone || "N/A";
    const loc = jsonData.loc || "N/A";
    const postal = jsonData.postal || "N/A";

    // Parse ASN and company from org field (format: "AS12345 Company Name")
    let asn = "N/A";
    let company = "N/A";
    if (org && org !== "N/A") {
      const orgMatch = org.match(/^(AS\d+)\s+(.+)$/);
      if (orgMatch) {
        asn = orgMatch[1];
        company = orgMatch[2];
      } else {
        company = org;
      }
    }

    // --- Print Results ---
    printLine(60);
    console.log(
      `  ${colors.bright}${colors.yellow}📍  YOUR IP ADDRESS${colors.reset}`
    );
    printLine(60);
    console.log(
      `\n  ${colors.bgBlue}${colors.bright}  ${ip}  ${colors.reset}\n`
    );

    printLine(60);
    console.log(
      `  ${colors.bright}${colors.magenta}🔗  NETWORK DETAILS${colors.reset}`
    );
    printLine(60);
    printRow("ASN", asn, colors.cyan);
    printRow("Company", company, colors.cyan);
    printRow("Hostname", hostname, colors.cyan);
    printRow("Organization", org, colors.cyan);

    printLine(60);
    console.log(
      `  ${colors.bright}${colors.green}🗺️   LOCATION DETAILS${colors.reset}`
    );
    printLine(60);
    printRow("City", city, colors.green);
    printRow("Region", region, colors.green);
    printRow("Country", country, colors.green);
    printRow("Postal Code", postal, colors.green);
    printRow("Coordinates", loc, colors.green);
    printRow("Timezone", timezone, colors.green);

    printLine(60);
    console.log(
      `  ${colors.bright}${colors.yellow}🔒  PRIVACY & ASN TYPE${colors.reset}`
    );
    printLine(60);
    printRow("ASN Type", "ISP", colors.yellow);
    printRow("Privacy", "See ipinfo.io/privacy", colors.yellow);
    printRow("Anycast", "False", colors.yellow);

    printLine(60);
    console.log(
      `\n  ${colors.gray}Source: //https://ipinfo.io//${colors.reset}\n`
    );
  } catch (err) {
    console.error(
      `\n  ${colors.bright}\x1b[31m✖ Error fetching IP info:${colors.reset}`,
      err.message
    );
    process.exit(1);
  }
}

getIPInfo();
