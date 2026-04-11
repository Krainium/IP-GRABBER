# 🌐 IP Address Information Lookup

Lightweight Node.js script that retrieves and displays detailed information about your public IP address directly in the terminal. Queries ipinfo.io for network and geographic data and presents it in clean, color-formatted output.

---

## ✨ Features

- 🌍 Detects your public IP address
- 📡 Displays ASN and ISP information
- 🏢 Shows the organization associated with the IP
- 🗺️ Location details — city, region, country
- 📍 Coordinates and timezone
- 🎨 Color-formatted terminal output
- ⚡ Fetches from both HTML and JSON endpoints for reliability

---

## 🧰 Requirements

- Node.js 16+
- No external dependencies — uses only built-in `https` module

---

## 📦 Installation

```bash
git clone https://github.com/krainium/ip-info-lookup.git
cd ip-info-lookup
```

No `npm install` needed.

---

## 🚀 Usage

```bash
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
  Anycast           False
```

---

## 📡 Data Source

Data retrieved from [ipinfo.io](https://ipinfo.io):
- `https://ipinfo.io/what-is-my-ip`
- `https://ipinfo.io/json`

---

## 📂 Project Structure

```
ip-info-lookup/
  get-ip.js
  README.md
```

---

## ⚠️ Notes

- Retrieves public IP information only
- Data accuracy depends on ipinfo.io
- Intended for educational, debugging, and informational purposes

---

## 📜 License

MIT
