# Helix Virtual Laboratory

The static app is served from /virtual-lab/. The files here are its editable JavaScript sources. To rebuild from this directory use Node.js 22 or later, run `npm install` and `npm run build`. Serve the parent directory over localhost or HTTPS to test. The illustrations in the parent directory are WebP renders of the original Three.js scene. Fonts and bundled libraries are credited in ../credits.txt.

Instruments use procedural models and qualitative or simplified educational calculations. Missions use fictional data. Treat model parameters and numerical results as classroom examples. The source list in the footer describes the educational basis. For corrections, use the portfolio contact information.

## Privacy and multiplayer

The notebook uses local storage. CSV and FASTA processing takes place in the page. The Python and R tools start separate sandboxed environments on demand and require runtime downloads. Avoid confidential input. The rooms use PeerJS Cloud for signalling and WebRTC for data, with a BroadcastChannel path for tabs in the same browser. A host can connect to up to five guests. Only validated instrument settings, mission choices, room counts and predefined cues are exchanged. There is no account service or persistent network storage. Access depends on the room link. Cross-network connectivity depends on the network, signalling service and available ICE relays.

## Checks after changes

Exercise the six assemblies and each simulation, confirm shared-room navigation and slider state with two clients, test a mission through review and retry, and check sample results in every tool. Verify desktop and mobile layouts. For the included examples, expect MEFA* for Leaf_A, 52 ng/µL for dsDNA and a fourfold relative expression estimate. Both programming examples should print a mean of 0.485.
