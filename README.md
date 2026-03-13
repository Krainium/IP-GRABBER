# 🌐 IP Address Information Lookup

A lightweight Node.js script that retrieves and displays detailed information about your **public IP address** directly in the terminal.

The script queries **ipinfo.io** to gather network and geographic data about your IP and presents it in a clean, color-formatted output for easy reading.

---

## ✨ Features

* 🌍 Detects your **public IP address**
* 📡 Displays **ASN and ISP information**
* 🏢 Shows the **organization/company** associated with the IP
* 🗺️ Displays **location details** (city, region, country)
* 📍 Shows **coordinates and timezone**
* 🎨 Clean **color-formatted terminal output**
* ⚡ Fetches data from both **HTML and JSON endpoints** for reliability
* 📊 Structured output sections:

  * IP Address
  * Network Details
  * Location Details
  * Privacy / ASN Type

---

## 🧰 Requirements

* **Node.js 16+**

### Node Modules

This script only uses built-in Node.js modules:

* `https`

No external dependencies are required.

---

## 📦 Installation

Clone the repository:

```
git clone https://github.com/krainium/ip-info-lookup.git
cd ip-info-lookup
```

Since the script only uses Node’s built-in modules, **no dependency installation is needed**.

---

## 🚀 Usage

Run the script using Node.js:

```
node get-ip.js
```

---

## 🖥 Example Output

```
╔══════════════════════════════════════════════════════╗
║           🌐  IP ADDRESS INFORMATION LOOKUP          ║
╚══════════════════════════════════════════════════════╝

📍 YOUR IP ADDRESS
  203.0.113.45

🔗 NETWORK DETAILS
  ASN               AS12345
  Company           Example ISP
  Hostname          host.example.com
  Organization      AS12345 Example ISP

🗺️ LOCATION DETAILS
  City              Lagos
  Region            Lagos
  Country           NG
  Postal Code       100001
  Coordinates       6.5244,3.3792
  Timezone          Africa/Lagos

🔒 PRIVACY & ASN TYPE
  ASN Type          ISP
  Privacy           See ipinfo.io/privacy
  Anycast           False
```

---

## 📡 Data Source

Information is retrieved from:

* https://ipinfo.io

Endpoints used:

* `https://ipinfo.io/what-is-my-ip`
* `https://ipinfo.io/json`

---

## 📂 Project Structure

```
ip-info-lookup/
│
├── get-ip.js
└── README.md
```

---

## ⚠️ Notes

* This tool retrieves **public IP information only**.
* Data accuracy depends on the information provided by **ipinfo.io**.
* The script is intended for **educational, debugging, and informational purposes**.

---

## 📜 License

MIT License

---

## 👨‍💻 Author
Made with ❤️ by krainium

If you find this project useful, consider ⭐ starring the repository.
