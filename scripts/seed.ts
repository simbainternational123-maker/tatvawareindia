/**
 * Seed script — creates initial admin user and site settings.
 * Run: npm run seed
 *
 * Requires MONGODB_URI in .env.local
 * *
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI!;
if (!MONGODB_URI) {
  console.error("❌  MONGODB_URI is not set in .env.local");
  process.exit(1);
}

// ─── Inline schemas (avoid circular import issues in Node scripts) ─────────────

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "admin" },
  },
  { timestamps: true }
);

const SiteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    value: mongoose.Schema.Types.Mixed,
    group: String,
    label: String,
    type: String,
  },
  { timestamps: true }
);

const User = mongoose.models.User ?? mongoose.model("User", UserSchema);
const SiteSetting = mongoose.models.SiteSetting ?? mongoose.model("SiteSetting", SiteSettingSchema);

// ─── Default settings ─────────────────────────────────────────────────────────

const defaultSettings = [
  { key: "siteName", value: "Tatvaware", group: "general", label: "Site Name", type: "text" },
  { key: "tagline", value: "End-to-End Custom Packaging Solutions", group: "general", label: "Tagline", type: "text" },
  { key: "email", value: "marketing@tatvaware.com", group: "contact", label: "Email", type: "text" },
  { key: "phone1", value: "0120-4257808", group: "contact", label: "Phone 1", type: "text" },
  { key: "phone2", value: "+91-9267984500", group: "contact", label: "Phone 2", type: "text" },
  { key: "whatsapp", value: "919267984500", group: "contact", label: "WhatsApp", type: "text" },
  { key: "address", value: "Office No. 1020 & 1021, Tower 1, 10th Floor, Assotech Business Cresterra, Sector 135, Noida", group: "contact", label: "Address", type: "textarea" },
  { key: "metaTitle", value: "Tatvaware | End-to-End Custom Packaging Solutions", group: "seo", label: "Default Meta Title", type: "text" },
  { key: "metaDescription", value: "Tatvaware delivers end-to-end packaging solutions — custom design, material sourcing, and production at scale — for hospitality brands and D2C businesses.", group: "seo", label: "Default Meta Description", type: "textarea" },
];

async function seed() {
  console.log("🌱  Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });
  console.log("✅  Connected");

  // Create admin user
  const adminEmail = "admin@tatvaware.com";
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const hashed = await bcrypt.hash("Admin@123", 12);
    await User.create({
      name: "Admin",
      email: adminEmail,
      password: hashed,
      role: "admin",
    });
    console.log(`✅  Admin user created: ${adminEmail} / Admin@123`);
    console.log("⚠️   CHANGE THE PASSWORD IMMEDIATELY after first login!");
  } else {
    console.log("ℹ️   Admin user already exists — skipping");
  }

  // Seed settings
  let settingsCreated = 0;
  for (const s of defaultSettings) {
    const exists = await SiteSetting.findOne({ key: s.key });
    if (!exists) {
      await SiteSetting.create(s);
      settingsCreated++;
    }
  }
  console.log(`✅  Site settings seeded (${settingsCreated} new, ${defaultSettings.length - settingsCreated} already existed)`);

  await mongoose.disconnect();
  console.log("✅  Seed complete!");
}

seed().catch((err) => {
  console.error("❌  Seed failed:", err);
  process.exit(1);
});
