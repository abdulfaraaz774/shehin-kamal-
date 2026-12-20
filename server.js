const express = require("express");
const QRCode = require("qrcode");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const PROFILE_URL =
  process.env.PUBLIC_PROFILE_URL ||
  `http://localhost:${PORT}/p/shehin-kamal`;

app.get("/", (req, res) => {
  res.redirect("/p/shehin-kamal");
});

app.get("/p/shehin-kamal", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/qr.png", async (req, res) => {
  try {
    const image = await QRCode.toBuffer(PROFILE_URL, {
      width: 700,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#07111D",
        light: "#FFFFFF"
      }
    });

    res.type("png").send(image);
  } catch (error) {
    console.error(error);
    res.status(500).send("QR generation failed");
  }
});

app.get("/contact.vcf", (req, res) => {
  const contact = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Shehin Kamal",
    "N:Kamal;Shehin;;;",
    "ORG:SBK Real Estate",
    "TITLE:Facilities Manager",
    "TEL;TYPE=CELL:+971561797670",
    "EMAIL:shehin.kamal@sbkrealestate.com",
    "ADR;TYPE=WORK:;;Dubai;;;United Arab Emirates",
    "END:VCARD"
  ].join("\r\n");

  res.setHeader("Content-Type", "text/vcard; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="Shehin-Kamal.vcf"'
  );

  res.send(contact);
});

app.get("/health", (req, res) => {
  res.json({ status: "online" });
});

app.listen(PORT, () => {
  console.log("------------------------------------");
  console.log("SHEHIN PREMIUM 3D DIGITAL CARD");
  console.log("------------------------------------");
  console.log(`Website: http://localhost:${PORT}`);
  console.log(`Profile: http://localhost:${PORT}/p/shehin-kamal`);
  console.log(`QR: http://localhost:${PORT}/qr.png`);
});