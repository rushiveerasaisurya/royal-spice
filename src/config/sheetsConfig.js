/**
 * Google Sheets Configuration for ROYAL SPICE Digital Menu Book.
 *
 * Connected live spreadsheet:
 * https://docs.google.com/spreadsheets/d/1Wjid-bQYIgRX0Lq_CZxjca-KHAD-NbF0Nt2HPocu34c/edit
 */
export const DEFAULT_GOOGLE_SHEETS_URL =
  'https://docs.google.com/spreadsheets/d/1Wjid-bQYIgRX0Lq_CZxjca-KHAD-NbF0Nt2HPocu34c/edit';

export const SHEETS_CONFIG = {
  // Primary Menu tab URL (published CSV or standard Google Sheets URL)
  menuSheetUrl: import.meta.env.VITE_MENU_SHEET_URL || '',

  // Restaurant Info tab URL (published CSV or standard Google Sheets URL)
  restaurantSheetUrl: import.meta.env.VITE_RESTAURANT_SHEET_URL || '',

  // Shared Google Spreadsheet URL containing both "Menu" and "Restaurant" tabs
  spreadsheetUrl: import.meta.env.VITE_GOOGLE_SHEETS_URL || DEFAULT_GOOGLE_SHEETS_URL,

  // Tab names when using the shared spreadsheetUrl
  menuSheetName: import.meta.env.VITE_MENU_TAB_NAME || 'Menu',
  restaurantSheetName: import.meta.env.VITE_RESTAURANT_TAB_NAME || 'Restaurant',

  // Cache duration in milliseconds (60s)
  cacheTtlMs: 60 * 1000,
};
