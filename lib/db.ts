import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { dummyGallery, dummyPackages, dummyStats } from "@/data/dummy";

const DB_PATH = process.env.MANDIRI_PRIBUMI_DB_PATH
  ? path.resolve(process.env.MANDIRI_PRIBUMI_DB_PATH)
  : path.join(process.cwd(), "data", "mandiri_pribumi.db");
const DB_DIR = path.dirname(DB_PATH);

const globalForDb = globalThis as unknown as { __mpDb?: Database.Database };

function init(db: Database.Database) {
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS packages (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      slug        TEXT NOT NULL UNIQUE,
      category    TEXT NOT NULL,
      title       TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      image       TEXT NOT NULL DEFAULT '',
      image_alt   TEXT NOT NULL DEFAULT '',
      theme       TEXT NOT NULL DEFAULT 'yellow',
      duration    TEXT NOT NULL DEFAULT '3D2N',
      highlights  TEXT NOT NULL DEFAULT '[]',
      includes    TEXT NOT NULL DEFAULT '[]',
      sort_order  INTEGER NOT NULL DEFAULT 0,
      is_active   INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      slug           TEXT NOT NULL UNIQUE,
      tag            TEXT NOT NULL,
      category       TEXT NOT NULL,
      trip_label     TEXT NOT NULL DEFAULT 'Family Trip',
      title          TEXT NOT NULL,
      location       TEXT NOT NULL DEFAULT '',
      description    TEXT NOT NULL DEFAULT '',
      image          TEXT NOT NULL DEFAULT '',
      image_alt      TEXT NOT NULL DEFAULT '',
      hero_image     TEXT NOT NULL DEFAULT '',
      gallery_images TEXT NOT NULL DEFAULT '[]',
      price          TEXT NOT NULL DEFAULT '450.000',
      price_unit     TEXT NOT NULL DEFAULT '/pax',
      duration       TEXT NOT NULL DEFAULT '3 hari 2 malam',
      transport      TEXT NOT NULL DEFAULT 'Bus Executive',
      accommodation  TEXT NOT NULL DEFAULT 'Selected Hotel & Resort',
      itinerary      TEXT NOT NULL DEFAULT '[]',
      facilities     TEXT NOT NULL DEFAULT '[]',
      excludes       TEXT NOT NULL DEFAULT '[]',
      testimonials   TEXT NOT NULL DEFAULT '[]',
      sort_order     INTEGER NOT NULL DEFAULT 0,
      is_active      INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS company_stats (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      key         TEXT NOT NULL UNIQUE,
      value       INTEGER NOT NULL DEFAULT 0,
      suffix      TEXT NOT NULL DEFAULT '+',
      prefix      TEXT NOT NULL DEFAULT '',
      label_line1 TEXT NOT NULL,
      label_line2 TEXT NOT NULL DEFAULT '',
      sort_order  INTEGER NOT NULL DEFAULT 0,
      is_active   INTEGER NOT NULL DEFAULT 1
    );
  `);

  // Additive migrations for existing gallery_items table
  const galCols = db.prepare("PRAGMA table_info(gallery_items)").all() as { name: string }[];
  const addCol = (name: string, def: string) => {
    if (!galCols.some((c) => c.name === name)) {
      db.exec(`ALTER TABLE gallery_items ADD COLUMN ${name} ${def}`);
    }
  };
  addCol("trip_label", "TEXT NOT NULL DEFAULT 'Family Trip'");
  addCol("hero_image", "TEXT NOT NULL DEFAULT ''");
  addCol("gallery_images", "TEXT NOT NULL DEFAULT '[]'");
  addCol("price", "TEXT NOT NULL DEFAULT '450.000'");
  addCol("price_unit", "TEXT NOT NULL DEFAULT '/pax'");
  addCol("duration", "TEXT NOT NULL DEFAULT '3 hari 2 malam'");
  addCol("transport", "TEXT NOT NULL DEFAULT 'Bus Executive'");
  addCol("accommodation", "TEXT NOT NULL DEFAULT 'Selected Hotel & Resort'");
  addCol("itinerary", "TEXT NOT NULL DEFAULT '[]'");
  addCol("facilities", "TEXT NOT NULL DEFAULT '[]'");
  addCol("excludes", "TEXT NOT NULL DEFAULT '[]'");
  addCol("testimonials", "TEXT NOT NULL DEFAULT '[]'");

  const count = (table: string) =>
    (db.prepare(`SELECT COUNT(*) AS c FROM ${table}`).get() as { c: number }).c;

  if (count("company_stats") === 0) {
    const insertStat = db.prepare(`
      INSERT INTO company_stats (key, value, suffix, prefix, label_line1, label_line2, sort_order, is_active)
      VALUES (@key, @value, @suffix, @prefix, @labelLine1, @labelLine2, @sortOrder, @isActive)
    `);
    const tx = db.transaction(() => {
      for (const s of dummyStats) {
        insertStat.run({ ...s, isActive: s.isActive ? 1 : 0 });
      }
    });
    tx();
  }

  if (count("packages") === 0) {
    const insertPkg = db.prepare(`
      INSERT INTO packages (slug, category, title, description, image, image_alt, theme, duration, highlights, includes, sort_order, is_active)
      VALUES (@slug, @category, @title, @description, @image, @imageAlt, @theme, @duration, @highlights, @includes, @sortOrder, @isActive)
    `);
    const tx = db.transaction(() => {
      for (const p of dummyPackages) {
        insertPkg.run({
          ...p,
          highlights: JSON.stringify(p.highlights),
          includes: JSON.stringify(p.includes),
          isActive: p.isActive ? 1 : 0,
        });
      }
    });
    tx();
  }

  // Upsert gallery items so detailed fields stay synced with dummy.ts
  const upsertGal = db.prepare(`
    INSERT INTO gallery_items (
      slug, tag, category, trip_label, title, location, description, image, image_alt,
      hero_image, gallery_images, price, price_unit, duration, transport, accommodation,
      itinerary, facilities, excludes, testimonials, sort_order, is_active
    ) VALUES (
      @slug, @tag, @category, @tripLabel, @title, @location, @description, @image, @imageAlt,
      @heroImage, @galleryImages, @price, @priceUnit, @duration, @transport, @accommodation,
      @itinerary, @facilities, @excludes, @testimonials, @sortOrder, @isActive
    )
    ON CONFLICT(slug) DO UPDATE SET
      tag = excluded.tag,
      category = excluded.category,
      trip_label = excluded.trip_label,
      title = excluded.title,
      location = excluded.location,
      description = excluded.description,
      image = excluded.image,
      image_alt = excluded.image_alt,
      hero_image = excluded.hero_image,
      gallery_images = excluded.gallery_images,
      price = excluded.price,
      price_unit = excluded.price_unit,
      duration = excluded.duration,
      transport = excluded.transport,
      accommodation = excluded.accommodation,
      itinerary = excluded.itinerary,
      facilities = excluded.facilities,
      excludes = excluded.excludes,
      testimonials = excluded.testimonials,
      sort_order = excluded.sort_order,
      is_active = excluded.is_active
  `);
  const txGal = db.transaction(() => {
    for (const g of dummyGallery) {
      upsertGal.run({
        ...g,
        galleryImages: JSON.stringify(g.galleryImages),
        itinerary: JSON.stringify(g.itinerary),
        facilities: JSON.stringify(g.facilities),
        excludes: JSON.stringify(g.excludes),
        testimonials: JSON.stringify(g.testimonials),
        isActive: g.isActive ? 1 : 0,
      });
    }
  });
  txGal();
}

export function getDb(): Database.Database {
  if (!globalForDb.__mpDb) {
    fs.mkdirSync(DB_DIR, { recursive: true });
    const db = new Database(DB_PATH);
    init(db);
    globalForDb.__mpDb = db;
  }
  return globalForDb.__mpDb;
}
