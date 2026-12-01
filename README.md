# 📊 ExportDataFile

[![npm version](https://img.shields.io/npm/v/exportdatafile.svg)](https://www.npmjs.com/package/exportdatafile)
[![npm downloads](https://img.shields.io/npm/dm/exportdatafile.svg)](https://www.npmjs.com/package/exportdatafile)
[![license](https://img.shields.io/npm/l/exportdatafile.svg)](https://github.com/samsularifin05/exportdatafile/blob/main/LICENSE)

Library JavaScript/TypeScript yang powerful dan mudah digunakan untuk mengekspor data ke berbagai format file (Excel, PDF, dan TXT) tanpa memerlukan kode sisi server.

## 🎯 Demo

Lihat demo lengkap dengan berbagai contoh penggunaan di folder [demo/](./demo/)

Untuk menjalankan demo:

```bash
cd demo
npm install
npm run dev
```

Demo akan terbuka di browser pada `http://localhost:3006`

## ✨ Fitur Utama

- 📥 **Multi-Format Export**: Ekspor ke Excel (`.xlsx`), PDF (`.pdf`), dan TXT (`.txt`)
- 🏢 **Multi-Section / Multi-Toko**: Cetak banyak cabang/toko dalam 1 file (halaman terpisah dengan kop dinamis di PDF, serta multi-sheet atau tumpuk 1 sheet di Excel)
- 🔗 **Dynamic Column Merge (`_merge` / `colSpan`)**: Gabung sel horizontal secara parsial di baris data maupun multi-level header (`child[]`)
- 🎨 **Conditional Styling & Kop Surat**: Pewarnaan dinamis per baris/sel (`rowStyle` / `cellStyle`), `companyHeader` (kop surat), `watermark`, dan kotak paraf/validasi (`signatureBox` / *Croscheck*)
- 📌 **Excel Productivity**: Dukungan `freezeHeader`, `autoFilter`, `autoWidth`, border tabel, dan zebra striping (`theme: "striped"`)
- 📊 **Grouping, Subtotal & Auto Row Number**: Pengelompokan data dengan subtotal otomatis dan penomoran urut (`showRowNumber`)
- 🔢 **Auto Formatting**: Format otomatis untuk Rupiah (`RP`), gram (`GR`), tanggal (`DATE`/`DATETIME`), angka (`NUMBER`), dan gambar Base64 (`IMAGE`)
- 🎯 **TypeScript Support**: Full TypeScript support (CJS & ESM) dengan nol kerentanan dependensi (`@samsularifin05/exceljs-next` & `jspdf`)

## 🚀 Quick Start

### Instalasi

```bash
npm install exportdatafile
```

atau

```bash
yarn add exportdatafile
```

### Contoh Penggunaan Dasar

```typescript
import { ExportData, ColumnGenarator } from "exportdatafile";

// Define your data type
interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  date: string;
}

// Your data
const products: Product[] = [
  {
    id: "001",
    name: "Laptop",
    price: 15000000,
    stock: 10,
    date: "2024-01-15",
  },
  {
    id: "002",
    name: "Mouse",
    price: 150000,
    stock: 50,
    date: "2024-01-16",
  },
];

// Define columns
const columns: ColumnGenarator<Product>[] = [
  {
    label: "ID Produk",
    key: "id",
  },
  {
    label: "Nama Produk",
    key: "name",
  },
  {
    label: "Harga",
    key: "price",
    options: {
      format: "RP", // Auto format as Rupiah
      halign: "right",
    },
  },
  {
    label: "Stok",
    key: "stock",
    options: {
      format: "NUMBER",
      halign: "center",
    },
  },
  {
    label: "Tanggal",
    key: "date",
    options: {
      format: "DATE",
    },
  },
];

// Export to Excel
ExportData({
  type: ["EXCEL"],
  data: products,
  columns: columns,
  title: "LAPORAN DATA PRODUK",
  grouping: [],
});
```

## 📖 Dokumentasi Lengkap

### 1. Column Configuration

#### ColumnGenarator Interface

```typescript
interface ColumnGenarator<T> {
  key: keyof T; // Key dari data object
  label?: string; // Label kolom yang ditampilkan
  options?: {
    format?: FormatType; // Format data ("RP" | "GR" | "NUMBER" | "DATE" | "DATETIME" | "IMAGE" | "INDEX")
    halign?: HalignType; // Horizontal alignment ("left" | "center" | "right")
    valign?: ValignType; // Vertical alignment ("top" | "middle" | "bottom")
    txtColor?: string; // Warna teks (#RRGGBB atau RRGGBB)
    bgColor?: string; // Warna background (#RRGGBB atau RRGGBB)
    width?: number; // Lebar kolom
    disabledColumn?: boolean; // Sembunyikan kolom
    disabledFooter?: boolean; // Disable perhitungan footer untuk kolom ini
    cellStyle?: (cellValue: any, rowData: any, rowIndex: number) => CellStyleResult | undefined; // Styling kondisional per sel
    colSpan?: number | "REST" | "ALL" | ((cellValue: any, rowData: any, rowIndex: number) => number | "REST" | "ALL" | undefined); // Merge horizontal dinamis
  };
  child?: ColumnGenarator<T>[]; // Nested multi-level columns
  formatter?: (cellValue: any, rowData: any) => any; // Custom formatter nilai
}
```

#### Format Types

| Format     | Deskripsi                 | Contoh Input                | Contoh Output          |
| ---------- | ------------------------- | --------------------------- | ---------------------- |
| `RP`       | Format mata uang ribuan   | `15000`                     | `15,000`               |
| `GR`       | Format gram (3 desimal)   | `19.05`                     | `19.050`               |
| `NUMBER`   | Format angka              | `10`                        | `10`                   |
| `INDEX`    | Nomor urut baris otomatis | -                           | `1`, `2`, `3`          |
| `DATE`     | Format tanggal (WIB)      | `2026-01-15`                | `15-01-2026`           |
| `DATETIME` | Format tanggal & jam (WIB)| `2026-01-15T03:30:00Z`      | `15-01-2026 10:30:00`  |
| `IMAGE`    | Gambar Base64 (PNG/JPEG)  | `data:image/png;base64,...` | Gambar di PDF & Excel  |

#### Alignment Types

- **halign**: `"left"` | `"center"` | `"right"`
- **valign**: `"top"` | `"middle"` | `"bottom"`

### 2. Custom Formatter

Gunakan `formatter` untuk memanipulasi data sebelum export:

```typescript
const columns: ColumnGenarator<Product>[] = [
  {
    label: "Status",
    key: "stock",
    formatter: (cellValue, rowData) => {
      return cellValue > 10 ? "Tersedia" : "Stok Menipis";
    },
  },
  {
    label: "Harga Diskon",
    key: "price",
    options: {
      format: "RP",
    },
    formatter: (cellValue, rowData) => {
      // Berikan diskon 10% jika stok > 20
      return rowData.stock > 20 ? cellValue * 0.9 : cellValue;
    },
  },
];
```

### 3. Grouping & Subtotal

Kelompokkan data berdasarkan kolom tertentu dengan subtotal otomatis:

```typescript
interface Transaction {
  category: string;
  product: string;
  amount: number;
}

const data: Transaction[] = [
  { category: "Elektronik", product: "Laptop", amount: 15000000 },
  { category: "Elektronik", product: "Mouse", amount: 150000 },
  { category: "Furniture", product: "Meja", amount: 2000000 },
  { category: "Furniture", product: "Kursi", amount: 1500000 },
];

ExportData({
  type: ["EXCEL", "PDF"],
  data: data,
  columns: columns,
  title: "LAPORAN TRANSAKSI",
  grouping: ["category"], // Group by category
  footerSetting: {
    subTotal: {
      caption: "SUBTOTAL",
      enableCount: true,
      captionItem: "Items",
    },
    grandTotal: {
      caption: "GRAND TOTAL",
      enableCount: true,
      captionItem: "Total Items",
    },
  },
});
```

### 4. Excel Export Configuration

```typescript
const kasTokoColumns: ColumnGenarator<any>[] = [
  { key: "uraian", label: "URAIAN", options: { width: 28 } },
  { key: "q", label: "Q", options: { format: "NUMBER", halign: "center", width: 6 } },
  {
    key: "berat_group",
    label: "BERAT",
    child: [
      { key: "netto", label: "NETTO", options: { format: "GR", width: 10 } },
      { key: "bruto", label: "BRUTO", options: { format: "GR", width: 10 } },
      { key: "bulat", label: "BULAT", options: { format: "GR", width: 10 } },
    ],
  },
  { key: "tunai", label: "TUNAI", options: { format: "RP", width: 15 } },
  {
    key: "bank_group",
    label: "BANK",
    child: [
      { key: "bank_bri", label: "BRI", options: { format: "RP", width: 12 } },
      { key: "bank_bca", label: "BCA", options: { format: "RP", width: 12 } },
    ],
  },
  { key: "jumlah", label: "JUMLAH", options: { format: "RP", width: 16 } },
];

ExportData({
  type: ["EXCEL"],
  data: data,
  columns: columns,
  title: "LAPORAN PENJUALAN",
  grouping: [],
  excelSetting: {
    titleExcel: "Laporan Penjualan Bulanan", // Custom title
    bgColor: "4472C4", // Header background color (hex tanpa #)
    txtColor: "FFFFFF", // Header text color (hex tanpa #)
    additionalTextHeader:
      "PT. Contoh Perusahaan\nJl. Contoh No. 123\nTelp: 021-12345678",
    startY: 5, // Mulai dari baris ke-5
    grandTotalSetting: {
      disableGrandTotal: false,
      colSpan: 2, // Grand total span 2 kolom pertama
    },
    customHeader: (worksheet, lastIndex) => {
      // Custom header logic
      const row = worksheet.getRow(1);
      row.height = 30;
      row.font = { bold: true, size: 16 };
    },
    customFooter: (worksheet, lastIndex) => {
      // Custom footer logic
      const row = worksheet.addRow(["", "Total Keseluruhan", "Rp 100.000.000"]);
      row.font = { bold: true };
    },
  },
});
```

### 5. PDF Export Configuration

```typescript
const kasTokoColumns: ColumnGenarator<any>[] = [
  { key: "uraian", label: "URAIAN", options: { width: 28 } },
  { key: "q", label: "Q", options: { format: "NUMBER", halign: "center", width: 6 } },
  {
    key: "berat_group",
    label: "BERAT",
    child: [
      { key: "netto", label: "NETTO", options: { format: "GR", width: 10 } },
      { key: "bruto", label: "BRUTO", options: { format: "GR", width: 10 } },
      { key: "bulat", label: "BULAT", options: { format: "GR", width: 10 } },
    ],
  },
  { key: "tunai", label: "TUNAI", options: { format: "RP", width: 15 } },
  {
    key: "bank_group",
    label: "BANK",
    child: [
      { key: "bank_bri", label: "BRI", options: { format: "RP", width: 12 } },
      { key: "bank_bca", label: "BCA", options: { format: "RP", width: 12 } },
    ],
  },
  { key: "jumlah", label: "JUMLAH", options: { format: "RP", width: 16 } },
];

ExportData({
  type: ["PDF"],
  data: data,
  columns: columns,
  title: "LAPORAN PENJUALAN",
  grouping: [],
  date: {
    start_date: "01-01-2024",
    end_date: "31-01-2024",
    caption: "Periode",
  },
  pdfSetting: {
    orientation: "l", // "l" = landscape, "p" = portrait
    unit: "mm",
    bgColor: "E8E5E5", // Header background (hex tanpa #)
    txtColor: "000000", // Header text color (hex tanpa #)
    theme: "grid", // "grid" | "striped" | "plain"
    fontSIze: 10,
    textHeaderLeft: "PT. Contoh Perusahaan\nJl. Contoh No. 123",
    textHeaderRight: "Telp: 021-12345678\nEmail: info@contoh.com",
    openNewTab: true, // Buka PDF di tab baru
    disablePrintDate: false,
    startY: 40, // Mulai tabel dari posisi Y
    grandTotalSetting: {
      disableGrandTotal: false,
      colSpan: 2,
    },
    customHeader: (doc, finalY, autoTable) => {
      // Custom header sebelum tabel
      doc.setFontSize(14);
      doc.text("Header Kustom", 15, 20);
    },
    customFooter: (doc, finalY, autoTable) => {
      // Custom footer setelah tabel
      doc.setFontSize(10);
      doc.text("Footer Kustom", 15, finalY + 10);

      // Tambah tabel tambahan
      if (autoTable) {
        autoTable(doc, {
          startY: finalY + 15,
          head: [["Keterangan", "Nilai"]],
          body: [
            ["Total Transaksi", "100"],
            ["Total Nilai", "Rp 100.000.000"],
          ],
        });
      }
    },
  },
});
```

### 6. TXT Export Configuration

Export data sebagai file teks dengan template custom:

```typescript
interface Receipt {
  invoice_no: string;
  customer: string;
  date: string;
  amount: number;
  payment_method: string;
}

const receipt: Receipt = {
  invoice_no: "INV-001",
  customer: "John Doe",
  date: "2024-01-15",
  amount: 150000,
  payment_method: "Cash",
};

ExportData({
  type: ["TXT"],
  data: [], // Tidak digunakan untuk TXT
  columns: [], // Tidak digunakan untuk TXT
  title: "STRUK PEMBAYARAN",
  grouping: [],
  txtSetting: {
    dataTxt: receipt, // Bisa single object atau array
    titleTxt: "Struk Pembayaran",
    copy: true, // Auto copy ke clipboard
    templateTxt: `
========================================
           STRUK PEMBAYARAN
========================================
No. Invoice    : {invoice_no}
Nama Customer  : {customer}
Tanggal        : {date}
Metode Bayar   : {payment_method}
----------------------------------------
Total Bayar    : Rp {amount}
========================================
      Terima Kasih Atas Kunjungan Anda
========================================
    `,
  },
});
```

### 7. Multi-Format Export

Export ke beberapa format sekaligus:

```typescript
const kasTokoColumns: ColumnGenarator<any>[] = [
  { key: "uraian", label: "URAIAN", options: { width: 28 } },
  { key: "q", label: "Q", options: { format: "NUMBER", halign: "center", width: 6 } },
  {
    key: "berat_group",
    label: "BERAT",
    child: [
      { key: "netto", label: "NETTO", options: { format: "GR", width: 10 } },
      { key: "bruto", label: "BRUTO", options: { format: "GR", width: 10 } },
      { key: "bulat", label: "BULAT", options: { format: "GR", width: 10 } },
    ],
  },
  { key: "tunai", label: "TUNAI", options: { format: "RP", width: 15 } },
  {
    key: "bank_group",
    label: "BANK",
    child: [
      { key: "bank_bri", label: "BRI", options: { format: "RP", width: 12 } },
      { key: "bank_bca", label: "BCA", options: { format: "RP", width: 12 } },
    ],
  },
  { key: "jumlah", label: "JUMLAH", options: { format: "RP", width: 16 } },
];

ExportData({
  type: ["EXCEL", "PDF", "TXT"], // Export ke 3 format
  // atau gunakan ["ALL"] untuk semua format
  data: data,
  columns: columns,
  title: "LAPORAN LENGKAP",
  grouping: [],
  excelSetting: {
    /* ... */
  },
  pdfSetting: {
    /* ... */
  },
  txtSetting: {
    /* ... */
  },
});
```

## 🎯 Contoh Kasus Penggunaan

### Contoh 1: Laporan Penjualan dengan Grouping

```typescript
interface Sales {
  region: string;
  salesperson: string;
  product: string;
  quantity: number;
  price: number;
  total: number;
}

const salesData: Sales[] = [
  {
    region: "Jakarta",
    salesperson: "Budi",
    product: "Laptop",
    quantity: 2,
    price: 15000000,
    total: 30000000,
  },
  {
    region: "Jakarta",
    salesperson: "Ani",
    product: "Mouse",
    quantity: 10,
    price: 150000,
    total: 1500000,
  },
  {
    region: "Bandung",
    salesperson: "Citra",
    product: "Keyboard",
    quantity: 5,
    price: 500000,
    total: 2500000,
  },
];

const columns: ColumnGenarator<Sales>[] = [
  { label: "Region", key: "region" },
  { label: "Sales Person", key: "salesperson" },
  { label: "Produk", key: "product" },
  {
    label: "Qty",
    key: "quantity",
    options: {
      format: "NUMBER",
      halign: "center",
    },
  },
  {
    label: "Harga",
    key: "price",
    options: {
      format: "RP",
      halign: "right",
    },
  },
  {
    label: "Total",
    key: "total",
    options: {
      format: "RP",
      halign: "right",
    },
  },
];

ExportData({
  type: ["EXCEL", "PDF"],
  data: salesData,
  columns: columns,
  title: "LAPORAN PENJUALAN PER REGION",
  grouping: ["region"], // Group by region
  date: {
    start_date: "01-01-2024",
    end_date: "31-01-2024",
  },
  footerSetting: {
    subTotal: {
      caption: "SUBTOTAL REGION",
      enableCount: true,
      captionItem: "Items",
    },
    grandTotal: {
      caption: "GRAND TOTAL",
      enableCount: true,
      captionItem: "Total Items",
    },
  },
  excelSetting: {
    bgColor: "4472C4",
    txtColor: "FFFFFF",
    additionalTextHeader: "PT. Contoh Jaya\nLaporan Penjualan",
  },
  pdfSetting: {
    orientation: "l",
    theme: "grid",
    textHeaderLeft: "PT. Contoh Jaya",
    openNewTab: true,
  },
});
```

### Contoh 2: Export dengan Custom Formatter

```typescript
interface Employee {
  id: string;
  name: string;
  salary: number;
  join_date: string;
  status: string;
}

const employees: Employee[] = [
  {
    id: "EMP001",
    name: "John Doe",
    salary: 8000000,
    join_date: "2020-01-15",
    status: "active",
  },
  {
    id: "EMP002",
    name: "Jane Smith",
    salary: 12000000,
    join_date: "2019-05-20",
    status: "active",
  },
];

const columns: ColumnGenarator<Employee>[] = [
  { label: "ID", key: "id" },
  { label: "Nama", key: "name" },
  {
    label: "Gaji",
    key: "salary",
    options: { format: "RP" },
  },
  {
    label: "Bonus (10%)",
    key: "salary",
    options: { format: "RP" },
    formatter: (cellValue) => cellValue * 0.1, // Hitung bonus 10%
  },
  {
    label: "Total Gaji",
    key: "salary",
    options: { format: "RP" },
    formatter: (cellValue) => cellValue * 1.1, // Gaji + bonus
  },
  {
    label: "Tanggal Bergabung",
    key: "join_date",
    options: { format: "DATE" },
  },
  {
    label: "Status",
    key: "status",
    formatter: (cellValue) => (cellValue === "active" ? "Aktif" : "Non-Aktif"),
  },
];

ExportData({
  type: ["EXCEL"],
  data: employees,
  columns: columns,
  title: "LAPORAN GAJI KARYAWAN",
  grouping: [],
});
```

### Multi-Section (Multi-Toko) & Merge Kolom Dinamis (`_merge`)

Untuk laporan multi-cabang/toko (seperti *Laporan Kas Toko*) yang setiap tokonya memiliki kop dinamis sendiri, pemisahan halaman terkontrol (*page break*), kotak validasi (`Croscheck`), serta penggabungan kolom parsial di baris data (`_merge`):

```typescript
const kasTokoColumns: ColumnGenarator<any>[] = [
  { key: "uraian", label: "URAIAN", options: { width: 28 } },
  { key: "q", label: "Q", options: { format: "NUMBER", halign: "center", width: 6 } },
  {
    key: "berat_group",
    label: "BERAT",
    child: [
      { key: "netto", label: "NETTO", options: { format: "GR", width: 10 } },
      { key: "bruto", label: "BRUTO", options: { format: "GR", width: 10 } },
      { key: "bulat", label: "BULAT", options: { format: "GR", width: 10 } },
    ],
  },
  { key: "tunai", label: "TUNAI", options: { format: "RP", width: 15 } },
  {
    key: "bank_group",
    label: "BANK",
    child: [
      { key: "bank_bri", label: "BRI", options: { format: "RP", width: 12 } },
      { key: "bank_bca", label: "BCA", options: { format: "RP", width: 12 } },
    ],
  },
  { key: "jumlah", label: "JUMLAH", options: { format: "RP", width: 16 } },
];

ExportData({
  type: ["PDF", "EXCEL"],
  title: "LAPORAN KAS TOKO",
  columns: kasTokoColumns, // Termasuk multi-level header via child[]
  excelSetting: {
    sectionMode: "sheet", // "sheet" (1 tab per toko, default) atau "stacked" (ditumpuk di 1 sheet)
    bgColor: "FFFFFF",
    txtColor: "000000",
    borderColor: "000000",
    border: true,
  },
  pdfSetting: {
    paperSize: "A4",
    orientation: "landscape",
    bgColor: "FFFFFF",
    txtColor: "000000",
    borderColor: "000000",
    theme: "grid",
    disablePrintDate: true,
  },
  sections: [
    {
      sheetName: "WAHYU REDJO R22A",
      header: {
        leftTitle: "WAHYU REDJO R22A",
        leftSubtitle: "JL. MANUKAN TAMA 1G NO. 38, SURABAYA",
        centerTitle: "TAMBAHAN BRG",
        rightTitle: "LAPORAN KAS TOKO",
        dateText: "Tanggal :01-12-2026",
      },
      signatureBox: {
        title: "Croscheck",
        placeholder: "(                                  )",
      },
      blocks: [
        {
          disableAutoFooter: true,
          data: [
            {
              uraian: "SALDO AWAL",
              tunai: 82921930,
              jumlah: 82921930,
              // Gabung 4 kolom mulai 'q' (q..bulat) & 12 kolom mulai 'bank_bri' (BANK..QRIS)
              _merge: { q: 4, bank_bri: 12 },
              _style: { bold: true },
            },
            {
              uraian: "PENERIMAAN (KREDIT)",
              _merge: { q: "REST" }, // Gabung dari 'q' sampai kolom terakhir
              _cellStyle: { uraian: { bold: true, halign: "center" } },
            },
          ],
        },
        {
          pageBreakBefore: true, // Pindah ke halaman baru di PDF untuk bagian Pengeluaran
          disableAutoFooter: true,
          data: [
            {
              uraian: "PENGELUARAN (DEBET)",
              _merge: { q: "REST" },
              _cellStyle: { uraian: { bold: true, halign: "center" } },
            },
            {
              uraian: "SALDO AKHIR",
              tunai: 79589030,
              jumlah: 79589030,
              _merge: { q: 4, bank_bri: 12 },
              _style: { bold: true },
            },
          ],
        },
      ],
    },
  ],
});
```

## 📋 API Reference

### GenaratorExport Interface

Interface utama untuk fungsi `ExportData`:

```typescript
interface GenaratorExport<T> {
  // Required Parameters
  columns: ColumnGenarator<T>[]; // Konfigurasi kolom
  type: FileType[]; // Tipe file export

  // Data Source (salah satu wajib diisi)
  data?: DataItemGenerator[]; // Data tunggal
  sections?: ExportSection<T>[]; // Data multi-toko / multi-bagian

  // Optional Parameters
  grouping?: string[]; // Array key untuk grouping (opsional)
  title?: string; // Judul laporan
  showRowNumber?: boolean | { label?: string; width?: number; resetPerGroup?: boolean }; // Kolom nomor urut otomatis
  rowStyle?: (rowData: DataItemGenerator, rowIndex: number) => CellStyleResult | undefined; // Conditional styling per baris
  download?: boolean; // Kontrol auto-download di browser (default: true)
  date?: DateConfig; // Konfigurasi tanggal
  pdfSetting?: PdfConfig; // Konfigurasi PDF
  excelSetting?: ExcelConfig; // Konfigurasi Excel
  txtSetting?: TxtConfig; // Konfigurasi TXT
  footerSetting?: FooterConfig; // Konfigurasi footer
}
```

### ExportData Parameters

| Parameter         | Type                        | Required     | Description                                                                   |
| ----------------- | --------------------------- | ------------ | ----------------------------------------------------------------------------- |
| `type`            | `FileType[]`                | ✅           | Array tipe file: `["EXCEL"]`, `["PDF"]`, `["TXT"]`, atau `["ALL"]`            |
| `columns`         | `ColumnGenarator[]`         | ✅           | Konfigurasi kolom laporan (mendukung `child[]` bertingkat)                    |
| `data`            | `DataItemGenerator[]`       | ⚠️ Salah satu | Data tabel tunggal (wajib jika `sections` tidak diisi)                        |
| `sections`        | `ExportSection[]`           | ⚠️ Salah satu | Daftar bagian/toko untuk laporan multi-cabang (wajib jika `data` tidak diisi) |
| `grouping`        | `string[]`                  | ❌           | Array key untuk pengelompokan baris (`item.detail`)                           |
| `groupingSetting` | `GroupingSettingType`       | ❌           | Objek atau fungsi styling baris header grup                                   |
| `title`           | `string`                    | ❌           | Judul utama laporan                                                           |
| `showRowNumber`   | `boolean \| RowNumberSetting`| ❌           | Tambahkan kolom nomor urut otomatis (`No`)                                    |
| `rowStyle`        | `RowStyleFunction`          | ❌           | Callback conditional styling per baris                                        |
| `download`        | `boolean`                   | ❌           | Kontrol auto-download file di browser (default: `true`)                       |
| `date`            | `DateConfig`                | ❌           | Konfigurasi rentang tanggal                                                   |
| `excelSetting`    | `ExcelConfig`               | ❌           | Konfigurasi spesifik Excel                                                    |
| `pdfSetting`      | `PdfConfig`                 | ❌           | Konfigurasi spesifik PDF                                                      |
| `txtSetting`      | `TxtConfig`                 | ❌           | Konfigurasi spesifik TXT                                                      |
| `footerSetting`   | `FooterConfig`              | ❌           | Konfigurasi subtotal & grand total                                            |

### ExportSection & Row Merge Metadata

```typescript
interface ExportSection<T = DataItemGenerator> {
  sheetName?: string; // Nama tab worksheet di Excel
  header?: {
    leftTitle?: string; // Contoh: "WAHYU REDJO R22A"
    leftSubtitle?: string; // Contoh: "JL. MANUKAN TAMA 1G NO. 38, SURABAYA"
    centerTitle?: string; // Contoh: "TAMBAHAN BRG"
    rightTitle?: string; // Contoh: "LAPORAN KAS TOKO"
    dateText?: string; // Contoh: "Tanggal :01-12-2026"
    logo?: string; // Opsional logo Base64
  };
  data?: DataItemGenerator[]; // Data langsung...
  blocks?: Array<{
    data: DataItemGenerator[]; // ...atau terbagi dalam sub-blok halaman
    pageBreakBefore?: boolean; // Paksa halaman baru di PDF (dengan header toko berulang)
    disableAutoFooter?: boolean; // Matikan subtotal/grandtotal otomatis pada blok ini
  }>;
  columns?: ColumnGenarator<T>[]; // Opsional override kolom khusus section ini
  signatureBox?: {
    title?: string; // Contoh: "Croscheck"
    placeholder?: string; // Default: "(                                  )"
    width?: number;
    height?: number;
    align?: "left" | "center" | "right";
  };
}

// Metadata khusus pada item baris data (opsional):
interface RowMetadata {
  _merge?: Record<string, number | "REST" | "ALL">; // Contoh: { q: 4, bank_bri: 12 }
  _style?: { txtColor?: string; bgColor?: string; bold?: boolean; italic?: boolean; halign?: "left" | "center" | "right" };
  _cellStyle?: Record<string, { txtColor?: string; bgColor?: string; bold?: boolean; italic?: boolean; halign?: "left" | "center" | "right" }>;
  _pageBreakBefore?: boolean; // Pindah halaman PDF sebelum baris ini
}
```

### DateConfig Interface

```typescript
interface DateConfig {
  start_date?: string; // Tanggal mulai (format: DD-MM-YYYY)
  end_date?: string; // Tanggal akhir (format: DD-MM-YYYY)
  caption?: string; // Caption untuk periode (default: "Periode")
}
```

**Contoh:**

```typescript
date: {
  start_date: "01-01-2024",
  end_date: "31-01-2024",
  caption: "Periode Laporan"
}
```

### PdfConfig Interface

```typescript
interface PdfConfig {
  orientation?: "p" | "portrait" | "l" | "landscape"; // Orientasi halaman
  unit?: "pt" | "px" | "in" | "mm" | "cm" | "ex" | "em" | "pc"; // Unit ukuran
  paperSize?: "A4" | "A3" | "LEGAL" | "LETTER"; // Preset ukuran kertas standar
  width?: number; // Lebar custom
  height?: number; // Tinggi custom
  fontSize?: number; // Ukuran font tabel (default: 8)
  fontSIze?: number; // Alias lama untuk backward compatibility
  bgColor?: string; // Warna background header (#RRGGBB atau RRGGBB)
  titlePdf?: string; // Custom title PDF
  txtColor?: string; // Warna teks header (#RRGGBB atau RRGGBB)
  borderColor?: string; // Warna garis tabel (#RRGGBB atau RRGGBB, mis. "000000")
  lineWidth?: number; // Ketebalan garis tabel (mm)
  startY?: number; // Posisi Y awal tabel
  header?: {
    column?: boolean; // Tampilkan header kolom di setiap halaman
    information?: boolean; // Tampilkan informasi header di setiap halaman
  };
  companyHeader?: {
    logo?: string; // Base64 image logo
    logoWidth?: number;
    logoHeight?: number;
    name: string; // Nama perusahaan/instansi
    subtitle?: string;
    address?: string;
    phone?: string;
    showDivider?: boolean; // Garis pembatas kop surat (default: true)
  };
  watermark?: string | {
    text: string;
    opacity?: number; // Default: 0.12
    fontSize?: number; // Default: 44
    color?: string;
    angle?: number; // Default: 35
  };
  signatureBox?: SignatureBoxSetting; // Kotak validasi/tanda tangan di akhir laporan
  textHeaderRight?: string; // Teks header kanan
  textHeaderLeft?: string; // Teks header kiri
  theme?: "grid" | "striped" | "plain"; // Theme tabel
  grandTotalSetting?: {
    disableGrandTotal?: boolean; // Disable grand total
    colSpan?: number; // Colspan untuk grand total
  };
  openNewTab?: boolean; // Buka PDF di tab baru
  download?: boolean; // Auto-download file PDF (default: true)
  disablePrintDate?: boolean; // Disable tanggal cetak
  returnDataUri?: (dataUri: string) => void;
  returnBlob?: (blob: Blob) => void;
  customHeader?: (doc: jsPDF, finalY: number, autoTable?: any) => void;
  customFooter?: (doc: jsPDF, finalY: number, autoTable?: any) => void;
}
```

### ExcelConfig Interface

```typescript
interface ExcelConfig {
  titleExcel?: string; // Custom title Excel
  bgColor?: string; // Warna background header (#RRGGBB atau RRGGBB)
  startY?: number; // Baris mulai (default: 1)
  txtColor?: string; // Warna teks header (#RRGGBB atau RRGGBB)
  borderColor?: string; // Warna border sel (#RRGGBB atau RRGGBB)
  additionalTextHeader?: string; // Teks tambahan di header
  sectionMode?: "sheet" | "stacked"; // Mode multi-section: "sheet" (1 tab/toko, default) atau "stacked" (1 sheet)
  signatureBox?: SignatureBoxSetting; // Kotak validasi/tanda tangan di akhir sheet/section
  freezeHeader?: boolean; // Kunci baris header saat scroll
  autoFilter?: boolean; // Aktifkan filter dropdown Excel pada header
  autoWidth?: boolean; // Sesuaikan lebar kolom otomatis berdasarkan panjang konten
  border?: boolean; // Tampilkan garis border tipis antar sel
  theme?: "grid" | "striped" | "plain"; // Grid border atau baris belang (striped)
  download?: boolean; // Auto-download file Excel (default: true)
  grandTotalSetting?: {
    disableGrandTotal?: boolean; // Disable grand total
    colSpan?: number; // Colspan untuk grand total
  };
  subTotal?: {
    disableGrandTotal?: boolean; // Disable subtotal
  };
  returnBuffer?: (base64DataUri: string) => void;
  returnBlob?: (blob: Blob, buffer: ArrayBuffer) => void;
  customHeader?: (worksheet: ExcelJS.Worksheet, lastIndex: number) => void;
  customFooter?: (worksheet: ExcelJS.Worksheet, lastIndex: number) => void;
}
```

### TxtConfig Interface

```typescript
interface TxtConfig {
  dataTxt?: DataItemGenerator | DataItemGenerator[]; // Data untuk template
  titleTxt: string; // Judul file TXT
  templateTxt?: string; // Template dengan placeholder {key}
  copy?: boolean; // Auto copy ke clipboard
}
```

**Contoh:**

```typescript
txtSetting: {
  dataTxt: { name: "John", amount: 15000 },
  titleTxt: "Receipt",
  copy: true,
  templateTxt: `
    Name: {name}
    Amount: Rp {amount}
  `
}
```

### FooterConfig Interface

```typescript
interface FooterConfig {
  subTotal?: {
    caption?: string; // Caption subtotal (default: "SUBTOTAL")
    disableSubtotal?: boolean; // Disable subtotal
    enableCount?: boolean; // Tampilkan jumlah item
    captionItem?: string; // Caption untuk jumlah item
  };
  grandTotal?: {
    caption?: string; // Caption grand total (default: "GRAND TOTAL")
    disableGrandTotal?: boolean; // Disable grand total
    captionItem?: string; // Caption untuk jumlah item
    enableCount?: boolean; // Tampilkan jumlah item
  };
}
```

## 🔧 Tips & Best Practices

### 1. Performance

Untuk data besar (>10,000 rows), pertimbangkan:

- Gunakan pagination di UI
- Export data dalam batch
- Disable fitur yang tidak diperlukan (grouping, subtotal)

### 2. Styling

```typescript
// Warna mendukung format hex dengan atau tanpa prefix '#'
excelSetting: {
  bgColor: "4472C4",  // ✅ Valid
  txtColor: "#FFFFFF" // ✅ Valid (otomatis dinormalisasi)
}
```

### 3. TypeScript

Manfaatkan TypeScript untuk type safety:

```typescript
interface MyData {
  id: number;
  name: string;
}

const columns: ColumnGenarator<MyData>[] = [
  { label: "ID", key: "id" }, // ✅ Type-safe
  { label: "Name", key: "name" }, // ✅ Type-safe
  { label: "Age", key: "age" }, // ❌ Error: 'age' tidak ada di MyData
];
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📦 Dependencies

- [jspdf](https://github.com/parallax/jsPDF) - PDF generation
- [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable) - PDF tables
- [@samsularifin05/exceljs-next](https://github.com/samsularifin05/exceljs-next) - Excel generation

## 🤝 Contributing

Kontribusi sangat diterima! Silakan buat issue atau pull request di [GitHub repository](https://github.com/samsularifin05/exportdatafile).

## 📄 License

ISC License - lihat file [LICENSE](LICENSE) untuk detail.

## 👨‍💻 Author

**Samsul Arifin**

- GitHub: [@samsularifin05](https://github.com/samsularifin05)
- NPM: [exportdatafile](https://www.npmjs.com/package/exportdatafile)

## 🔗 Links

- [NPM Package](https://www.npmjs.com/package/exportdatafile)
- [GitHub Repository](https://github.com/samsularifin05/exportdatafile)
- [Live Demo](https://exportdatafile.netlify.app)
- [Report Issues](https://github.com/samsularifin05/exportdatafile/issues)

---

⭐ Jika library ini membantu project Anda, berikan star di [GitHub](https://github.com/samsularifin05/exportdatafile)!
