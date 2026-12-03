<div align="center">

<img src="logo1.png" alt="PeerDropp logo" width="320">

# PeerDropp

**Share files instantly with a 4-digit code. Straight from device to device, nothing stored on a server.**

[Live site: peerdropp.site](https://peerdropp.site)

</div>

---

## What is PeerDropp?

PeerDropp is a free, browser-based, peer-to-peer file sharing tool. There is nothing to install and no account to create.

1. The **sender** picks a file (or several) and gets a 4-digit code, a link and a QR code.
2. The **receiver** types the code, opens the link or scans the QR code.
3. The file travels **directly between the two browsers**, encrypted, and is never uploaded to or stored on a server.

The code works for **4 minutes** and for up to **10 receivers**. The sender can stop sharing at any time.

## Features

**Sharing**
- Direct browser-to-browser transfer with WebRTC (via PeerJS)
- 4-digit code, copy-code button, copy-link button and a QR code
- Shared link `recieve.html?code=1234` fills in the code on the receiving device
- Up to 10 receivers per code, each with their own progress bar
- "Stop sharing now" button and automatic 4-minute expiry

**Files**
- Full-window drag-and-drop, or click to browse
- Select several files and they are bundled into one `.zip`
- File name and size shown before sending; 500 MB limit
- Live percentage and MB/s on both the sender and receiver screens
- Clear error messages for wrong codes, expired codes and lost connections

**Built-in file conversion**
- PDF to TXT, DOCX, PNG, JPG
- Word (.docx) to PDF or TXT
- Images to PDF, PNG, JPG
- Text files (TXT, CSV, MD, JSON, XML, HTML) to PDF, DOCX, PPTX, TXT
- Office files (DOC, ODT, RTF, PPT, PPTX, ODP, XLS, XLSX, ODS) to PDF through the optional converter server

## Privacy and security

- Files go straight from sender to receiver over an encrypted WebRTC connection (DTLS). PeerDropp does not store or log them.
- If two devices cannot connect directly, an encrypted relay (TURN) passes along the traffic. It cannot read the file.
- The signalling server (PeerJS) only sees the 4-digit code and IP addresses, never the file.
- Codes are generated with `crypto.getRandomValues`, expire after 4 minutes, and the receiver page locks for 60 seconds after 5 wrong codes.
- Files sent for conversion are deleted by the converter right after it finishes.
- The site sends HSTS, `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` headers (see `_headers`).
- No tracking cookies.

## How it works

```
Sender browser  <-- WebRTC (encrypted) -->  Receiver browser
        \                                     /
         '-- PeerJS signalling (code only) --'
```

1. `send.html` prepares the file, converting it in the browser or on the converter server if needed.
2. The sender's browser registers a random 4-digit ID with the PeerJS signalling server.
3. `recieve.html` connects to that ID. STUN finds a direct route, and TURN is the fallback when a network blocks direct links.
4. The file is streamed over a data channel in 64 KB chunks.

Both people must keep their tab open until the transfer finishes.

## Project structure

```
index.html        Landing page (choose Send or Receive)
send.html         Sender: pick files, convert, share code
recieve.html      Receiver: enter code, download file
style.css         Shared styles
footer.js         Shared footer and privacy dialog
logo1.png         Logo; send.png / recieve.png are page icons
_headers          Security headers (Cloudflare Pages / Netlify)
converter/        Optional conversion server (FastAPI, LibreOffice, pdf2docx, OCR)
render.yaml       Render.com blueprint for the converter
```

## Run it yourself

The frontend is plain static files, so there is no build step.

- **Locally:** run `python3 -m http.server 8000` in the project folder and open `http://localhost:8000`. Camera-free WebRTC works on `localhost`; other devices need HTTPS.
- **Hosting:** upload the folder to Cloudflare Pages, GitHub Pages or any static host. Use HTTPS, since WebRTC needs a secure context.
- **Converter (optional):** deploy `converter/` with the included `render.yaml`, or run `docker build -t peerdropp-converter ./converter`. Then set `CONVERTER_URL` in `send.html`. Everything else works without it.
- **Reliable connections:** create a free TURN app at [metered.ca](https://www.metered.ca) and paste its servers into `MY_ICE_SERVERS` in `send.html` and `recieve.html`. The free public relay used by default is shared and can be unreliable.

## Libraries (loaded from CDNs)

PeerJS 1.5.4, qrcodejs 1.0.0, pdf.js 3.11.174, jsPDF 2.5.1, docx 8.5.0, pptxgenjs 3.12.0, mammoth 1.8.0, JSZip 3.10.1, html2pdf.js 0.10.1

## Known limitations

- Both tabs must stay open during the transfer.
- Browser-side conversions keep only text. Layout, fonts and images are kept only for image-to-PDF and Word-to-PDF, or when the converter server is used.
- Scanned PDFs have no text in the browser. Use the server conversion for those.
- Without a working TURN relay, transfers between some networks (for example phone data to Wi-Fi) can fail.
- The wrong-code lock runs in the browser. A hard per-IP limit needs your own signalling server.

---
