# Redundant Network Simulator — PBL

A browser-based educational simulation for the project **Design and Simulation of a Redundant Network for Reliable Communication**.

## Run in VS Code
1. Extract this ZIP file.
2. Open the `redundant-network-pbl` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension and click **Go Live**.

## Features
- Three-router triangular topology (R1, R2, R3)
- Primary path: R1 → R2 → R3
- Backup path: R1 → R3
- Simulated link failure and restoration
- Route status, ping test, and event log

## Important academic note
This is a **front-end educational simulation**. It models route availability and failover in JavaScript. It does not run real OSPF, transmit real network packets, or configure Cisco routers. For a PBL that requires actual network-device configuration, validate the design separately in Cisco Packet Tracer and document the actual router configuration and test results.

## Publish with GitHub Pages
1. Create a GitHub repository, for example `redundant-network-pbl`.
2. Upload `index.html`, `style.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your URL will look like:
   `https://YOUR-USERNAME.github.io/redundant-network-pbl/`

Replace `YOUR-USERNAME` with your GitHub username. The exact live URL is created by GitHub after deployment.
