import * as XLSX from "xlsx";

export class ExcelUtilis {
  static readexcelData(filepath: string, sheetname: string): any[] {
    const workbook = XLSX.readFile(filepath);          // Load Excel file
    const worksheet = workbook.Sheets[sheetname];      // Pick the sheet
    return XLSX.utils.sheet_to_json(worksheet);        // Convert to JSON
  }
}
