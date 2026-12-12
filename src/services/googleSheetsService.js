import { SHEETS_CONFIG } from '../config/sheetsConfig.js';
import { DEFAULT_MENU_CSV, DEFAULT_RESTAURANT_CSV } from '../data/defaultSheetCsv.js';
import { csvToObjects } from '../utils/csvParser.js';

const cacheStore = new Map();

/**
 * Converts a standard Google Sheets URL or published URL into a direct CSV fetch URL.
 */
export function resolveGoogleSheetCsvUrl(rawUrl, sheetName) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return '';
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return '';
  }

  if (trimmed.includes('output=csv') || trimmed.includes('tqx=out:csv') || trimmed.includes('format=csv')) {
    return trimmed;
  }

  if (trimmed.includes('/spreadsheets/d/e/')) {
    const separator = trimmed.includes('?') ? '&' : '?';
    return `${trimmed}${separator}output=csv`;
  }

  const idMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (idMatch) {
    const spreadsheetId = idMatch[1];
    if (sheetName) {
      return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
    }
    const gidMatch = trimmed.match(/[?#&]gid=(\d+)/);
    if (gidMatch) {
      return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&gid=${gidMatch[1]}`;
    }
    return `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv`;
  }

  return trimmed;
}

function parseBooleanFlag(value, defaultValue = true) {
  if (value === undefined || value === null || value === '') {
    return defaultValue;
  }
  const normalized = String(value).trim().toLowerCase();
  if (['false', '0', 'no', 'n', 'unavailable', 'out of stock', 'sold out', 'off'].includes(normalized)) {
    return false;
  }
  if (['true', '1', 'yes', 'y', 'available', 'in stock', 'on'].includes(normalized)) {
    return true;
  }
  return defaultValue;
}

function parsePrice(rawPrice) {
  if (rawPrice === undefined || rawPrice === null) {
    return 0;
  }
  const cleaned = String(rawPrice).replace(/[^0-9.]/g, '');
  const numeric = Number.parseFloat(cleaned);
  return Number.isFinite(numeric) ? numeric : 0;
}

function pickField(record, keys, fallback = '') {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== '') {
      return record[key];
    }
  }
  return fallback;
}

function resolveAssetUrl(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') {
    return '';
  }
  const trimmed = rawPath.trim();
  if (!trimmed) {
    return '';
  }
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }
  const base = (import.meta?.env?.BASE_URL || '/').replace(/\/$/, '');
  return trimmed.startsWith('/') ? `${base}${trimmed}` : `${base}/${trimmed}`;
}

export function normalizeRestaurantData(csvText) {
  const rows = csvToObjects(csvText);
  const defaultRows = csvToObjects(DEFAULT_RESTAURANT_CSV);
  const defaults = {};

  defaultRows.forEach((row) => {
    if (row.field) {
      defaults[row.field.toLowerCase()] = row.value || '';
    }
  });

  const isKeyValueFormat = rows.some((r) => r.field !== undefined || r.key !== undefined);
  const mapped = { ...defaults };

  if (rows.length > 0) {
    if (isKeyValueFormat) {
      rows.forEach((row) => {
        const key = (row.field || row.key || '')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '');
        if (key && row.value !== undefined && row.value !== '') {
          mapped[key] = row.value;
        }
      });
    } else {
      Object.entries(rows[0]).forEach(([key, val]) => {
        if (val !== undefined && val !== '') {
          mapped[key] = val;
        }
      });
    }
  }

  return {
    name: mapped.name || mapped.restaurant_name || 'ROYAL SPICE',
    tagline: mapped.tagline || mapped.subtitle || 'Authentic Taste. Royal Flavours.',
    edition: mapped.edition || 'The Royal Tasting Book',
    welcomeTitle: mapped.welcome_title || 'A Celebration of Royal Indian Spice',
    welcomeNote:
      mapped.welcome_note ||
      'Slow-simmered gravies, aromatic aged basmati rice, and charcoal-kissed tandoor delicacies crafted fresh to order.',
    logo: resolveAssetUrl(mapped.logo || mapped.logo_url || ''),
    address: mapped.address || mapped.location || '',
    phone: mapped.phone || mapped.phone_number || mapped.contact || '',
    hours: mapped.hours || mapped.opening_hours || mapped.timings || '',
    mapsUrl: mapped.maps_url || mapped.google_maps_url || mapped.directions_url || '',
    footerText: mapped.footer_text || mapped.footer || 'Thank you for dining with us!',
  };
}

export function normalizeMenuCategories(csvText) {
  const rows = csvToObjects(csvText);
  const categoryMap = new Map();

  rows.forEach((row, index) => {
    const name = pickField(row, ['name', 'item_name', 'dish', 'title']);
    const category = pickField(row, ['category', 'section', 'menu_category'], 'Specials');
    if (!name) {
      return;
    }

    const item = {
      id: `${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index}`,
      category,
      name,
      description: pickField(row, ['description', 'desc', 'details']),
      price: parsePrice(pickField(row, ['price', 'rate', 'amount', 'cost'], '0')),
      image: resolveAssetUrl(pickField(row, ['image', 'image_url', 'photo', 'img'])),
      isNonVeg: parseBooleanFlag(pickField(row, ['non_veg', 'nonveg', 'is_non_veg'], 'true'), true),
      isAvailable: parseBooleanFlag(
        pickField(row, ['available', 'availability', 'status', 'in_stock'], 'true'),
        true
      ),
    };

    if (!categoryMap.has(category)) {
      categoryMap.set(category, []);
    }
    categoryMap.get(category).push(item);
  });

  return Array.from(categoryMap.entries()).map(([name, items]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    items,
  }));
}

async function fetchCsvWithCache(url) {
  const ttl = SHEETS_CONFIG.cacheTtlMs ?? 60000;
  const cached = cacheStore.get(url);

  if (cached && ttl > 0 && Date.now() - cached.timestamp < ttl) {
    return cached.text;
  }

  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`Google Sheets request failed with status ${response.status}`);
  }

  const text = await response.text();
  if (text.trim().startsWith('<!DOCTYPE html') || text.trim().startsWith('<html')) {
    throw new Error(
      'Google Sheet is currently private. Set Share -> Anyone with the link (Viewer) for live browser updates.'
    );
  }

  cacheStore.set(url, { text, timestamp: Date.now() });
  return text;
}

export async function fetchRoyalSpiceData() {
  const menuRawUrl = SHEETS_CONFIG.menuSheetUrl || SHEETS_CONFIG.spreadsheetUrl;
  const restaurantRawUrl = SHEETS_CONFIG.restaurantSheetUrl || SHEETS_CONFIG.spreadsheetUrl;

  const menuCsvUrl = resolveGoogleSheetCsvUrl(
    menuRawUrl,
    SHEETS_CONFIG.menuSheetUrl ? undefined : SHEETS_CONFIG.menuSheetName
  );
  const restaurantCsvUrl = resolveGoogleSheetCsvUrl(
    restaurantRawUrl,
    SHEETS_CONFIG.restaurantSheetUrl ? undefined : SHEETS_CONFIG.restaurantSheetName
  );

  if (!menuCsvUrl && !restaurantCsvUrl) {
    return {
      source: 'template',
      spreadsheetUrl: SHEETS_CONFIG.spreadsheetUrl,
      restaurant: normalizeRestaurantData(DEFAULT_RESTAURANT_CSV),
      categories: normalizeMenuCategories(DEFAULT_MENU_CSV),
      error: null,
    };
  }

  try {
    const [menuCsv, restaurantCsv] = await Promise.all([
      menuCsvUrl ? fetchCsvWithCache(menuCsvUrl) : Promise.resolve(DEFAULT_MENU_CSV),
      restaurantCsvUrl ? fetchCsvWithCache(restaurantCsvUrl) : Promise.resolve(DEFAULT_RESTAURANT_CSV),
    ]);

    const categories = normalizeMenuCategories(menuCsv);
    const restaurant = normalizeRestaurantData(restaurantCsv);

    if (!categories.length) {
      throw new Error('The configured Google Sheet menu has no valid items.');
    }

    return {
      source: 'google-sheets',
      spreadsheetUrl: SHEETS_CONFIG.spreadsheetUrl,
      restaurant,
      categories,
      error: null,
    };
  } catch (err) {
    return {
      source: 'fallback',
      spreadsheetUrl: SHEETS_CONFIG.spreadsheetUrl,
      restaurant: normalizeRestaurantData(DEFAULT_RESTAURANT_CSV),
      categories: normalizeMenuCategories(DEFAULT_MENU_CSV),
      error: err instanceof Error ? err.message : 'Unable to load Google Sheet data.',
    };
  }
}
