import jsPDF from 'jspdf';
import ExcelJS from '@samsularifin05/exceljs-next';

type FormatType = "RP" | "GR" | "DATETIME" | "DATE" | "NUMBER" | "IMAGE" | "INDEX" | "";
type HalignType = "center" | "right" | "left" | "";
type ValignType = "top" | "middle" | "bottom" | undefined;
type TableThemeType = "grid" | "striped" | "plain";
type PaperSizeType = "A4" | "A3" | "LEGAL" | "LETTER";
type ColSpanValue = number | "REST" | "ALL";
type RowMergeMap = Record<string, ColSpanValue>;
interface CellStyleResult {
    txtColor?: string;
    bgColor?: string;
    bold?: boolean;
    italic?: boolean;
    halign?: HalignType;
}
type CellStyleFunction<T = DataItemGenerator> = (cellValue: any, rowData: T, rowIndex: number) => CellStyleResult | undefined;
type RowStyleFunction<T = DataItemGenerator> = (rowData: T, rowIndex: number) => CellStyleResult | undefined;
type ColSpanFunction<T = DataItemGenerator> = (cellValue: any, rowData: T, rowIndex: number) => ColSpanValue | undefined;
interface RowNumberSetting {
    label?: string;
    width?: number;
    resetPerGroup?: boolean;
    halign?: HalignType;
}
interface CompanyHeaderSetting {
    logo?: string;
    logoWidth?: number;
    logoHeight?: number;
    name: string;
    subtitle?: string;
    address?: string;
    phone?: string;
    showDivider?: boolean;
}
interface WatermarkSetting {
    text: string;
    opacity?: number;
    fontSize?: number;
    color?: string;
    angle?: number;
}
interface SectionHeaderInfo {
    leftTitle?: string;
    leftSubtitle?: string;
    centerTitle?: string;
    rightTitle?: string;
    dateText?: string;
    logo?: string;
    logoWidth?: number;
    logoHeight?: number;
}
interface SignatureBoxSetting {
    title?: string;
    placeholder?: string;
    width?: number;
    height?: number;
    align?: "left" | "center" | "right";
}
interface SectionBlock {
    data: DataItemGenerator[];
    pageBreakBefore?: boolean;
    disableAutoFooter?: boolean;
}
interface ExportSection<T = DataItemGenerator> {
    sheetName?: string;
    header?: SectionHeaderInfo;
    data?: DataItemGenerator[];
    blocks?: SectionBlock[];
    columns?: ColumnGenarator<T>[];
    signatureBox?: SignatureBoxSetting;
}
interface ColumnGenarator<T> {
    key: keyof T;
    label?: string;
    options?: {
        format?: FormatType;
        halign?: HalignType;
        valign?: ValignType;
        txtColor?: string;
        bgColor?: string;
        width?: number;
        disabledColumn?: boolean;
        disabledFooter?: boolean;
        cellStyle?: CellStyleFunction<any>;
        colSpan?: ColSpanValue | ColSpanFunction<any>;
    };
    child?: ColumnGenarator<T>[];
    formatter?: (cellValue: any, rowData: any) => any;
}
interface DataItemGenerator {
    _merge?: RowMergeMap;
    _style?: CellStyleResult;
    _cellStyle?: Record<string, CellStyleResult>;
    _pageBreakBefore?: boolean;
    [key: string]: any;
}
type FileType = "EXCEL" | "PDF" | "TXT" | "ALL";
type GroupingStyle = {
    txtColor?: string;
    bgColor?: string;
    halign?: "left" | "right" | "center";
};
type CustomizePdfFunction = (doc: jsPDF, finalY: number, autoTable?: any) => void;
type addRowPdfPdfFunction = (tableRows?: any) => void;
type CustomizeFunctionExcel = (worksheet: ExcelJS.Worksheet, lastIndex: number) => void;
type GroupingSettingType = GroupingStyle | ((item: DataItemGenerator) => GroupingStyle);
interface GenaratorExport<T> {
    columns: ColumnGenarator<T>[];
    data?: DataItemGenerator[];
    sections?: ExportSection<T>[];
    type: FileType[];
    title?: string;
    grouping?: string[];
    groupingSetting?: GroupingSettingType;
    showRowNumber?: boolean | RowNumberSetting;
    rowStyle?: RowStyleFunction<any>;
    download?: boolean;
    pdfSetting?: {
        orientation?: "p" | "portrait" | "l" | "landscape";
        unit?: "pt" | "px" | "in" | "mm" | "cm" | "ex" | "em" | "pc";
        paperSize?: PaperSizeType;
        width?: number;
        height?: number;
        /** @deprecated Gunakan `fontSize` (tetap didukung untuk backward compatibility) */
        fontSIze?: number;
        fontSize?: number;
        bgColor?: string;
        titlePdf?: string;
        txtColor?: string;
        borderColor?: string;
        lineWidth?: number;
        startY?: number;
        header?: {
            column?: boolean;
            information?: boolean;
        };
        companyHeader?: CompanyHeaderSetting;
        watermark?: string | WatermarkSetting;
        signatureBox?: SignatureBoxSetting;
        textHeaderRight?: string;
        textHeaderLeft?: string;
        theme?: TableThemeType;
        grandTotalSetting?: {
            disableGrandTotal?: boolean;
            colSpan?: number;
        };
        openNewTab?: boolean;
        download?: boolean;
        disablePrintDate?: boolean;
        returnDataUri?(dataUri: string): void;
        returnBlob?(blob: Blob): void;
        addRow?: addRowPdfPdfFunction;
        customHeader?: CustomizePdfFunction;
        customFooter?: CustomizePdfFunction;
    };
    date?: {
        start_date?: string;
        end_date?: string;
        caption?: string;
    };
    txtSetting?: {
        dataTxt?: DataItemGenerator | DataItemGenerator[];
        titleTxt: string;
        templateTxt?: string;
        copy?: boolean;
    };
    excelSetting?: {
        titleExcel?: string;
        bgColor?: string;
        startY?: number;
        txtColor?: string;
        borderColor?: string;
        additionalTextHeader?: string;
        sectionMode?: "sheet" | "stacked";
        signatureBox?: SignatureBoxSetting;
        freezeHeader?: boolean;
        autoFilter?: boolean;
        autoWidth?: boolean;
        border?: boolean;
        theme?: TableThemeType;
        download?: boolean;
        grandTotalSetting?: {
            disableGrandTotal?: boolean;
            colSpan?: number;
        };
        subTotal?: {
            disableGrandTotal?: boolean;
        };
        returnBuffer?(buffer: string): void;
        returnBlob?(blob: Blob, buffer: ArrayBuffer): void;
        customHeader?: CustomizeFunctionExcel;
        customFooter?: CustomizeFunctionExcel;
    };
    footerSetting?: {
        subTotal?: {
            caption?: string;
            disableSubtotal?: boolean;
            enableCount?: boolean;
            captionItem?: string;
        };
        grandTotal?: {
            caption?: string;
            disableGrandTotal?: boolean;
            captionItem?: string;
            enableCount?: boolean;
        };
    };
}

/**
 * Ekspor ke PDF, Excel, atau TXT berdasarkan konfigurasi yang diberikan.
 */
declare const ExportData: <T>(config: GenaratorExport<T>) => void;

export { type CellStyleFunction, type CellStyleResult, type ColSpanFunction, type ColSpanValue, type ColumnGenarator, type CompanyHeaderSetting, type DataItemGenerator, ExportData, type ExportSection, type FileType, type FormatType, type GenaratorExport, type HalignType, type PaperSizeType, type RowMergeMap, type RowNumberSetting, type RowStyleFunction, type SectionBlock, type SectionHeaderInfo, type SignatureBoxSetting, type TableThemeType, type ValignType, type WatermarkSetting };
