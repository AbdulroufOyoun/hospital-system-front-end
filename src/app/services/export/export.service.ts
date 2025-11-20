import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ExportService {
  /**
   * تصدير البيانات إلى ملف CSV
   * @param data البيانات المراد تصديرها
   * @param filename اسم الملف
   * @param headers رؤوس الأعمدة
   */
  exportToCSV(data: unknown[], filename: string, headers: string[]): void {
    if (!data || data.length === 0) {
      return;
    }

    // إنشاء رأس CSV
    const csvHeaders = headers.join(',');

    // تحويل البيانات إلى صفوف CSV
    const csvRows = data.map((row) => {
      return headers
        .map((header) => {
          const value = this.getNestedValue(row, header);
          // إضافة علامات اقتباس للقيم التي تحتوي على فواصل
          return `"${String(value || '').replace(/"/g, '""')}"`;
        })
        .join(',');
    });

    // دمج الرأس والصفوف
    const csvContent = [csvHeaders, ...csvRows].join('\n');

    // إنشاء ملف وتنزيله
    const blob = new Blob(['\ufeff' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * طباعة الجدول
   * @param tableId معرف الجدول المراد طباعته
   */
  printTable(tableId: string): void {
    const printContent = document.getElementById(tableId);
    if (!printContent) {
      return;
    }

    // إنشاء نسخة من الجدول للطباعة
    const tableClone = printContent.cloneNode(true) as HTMLElement;

    // إزالة عمود Actions من thead
    const headerRows = tableClone.querySelectorAll('thead tr');
    headerRows.forEach((row) => {
      const allHeaders = Array.from(row.querySelectorAll('th'));
      allHeaders.forEach((th) => {
        const headerText = th.textContent?.toLowerCase().trim() || '';
        // البحث عن عمود Actions في header
        if (headerText.includes('action') || headerText === 'actions') {
          th.remove();
        }
      });
    });

    // إزالة عمود Actions من tbody
    const bodyRows = tableClone.querySelectorAll('tbody tr');
    bodyRows.forEach((row) => {
      const allCells = Array.from(row.querySelectorAll('td'));
      // البحث عن خلايا Actions - نبحث عن آخر عمود يحتوي على أزرار
      // أو عمود يحتوي على data-label="Actions"
      allCells.forEach((td) => {
        const dataLabel = td.getAttribute('data-label');
        const hasButtons = td.querySelector('button, .btn, .actions');

        // إزالة الخلية إذا كانت تحتوي على أزرار أو data-label="Actions"
        if (dataLabel === 'Actions' || hasButtons !== null) {
          td.remove();
        }
      });
    });

    // إزالة الأزرار والعناصر غير الضرورية (للأمان)
    const buttons = tableClone.querySelectorAll('button, .btn, .actions');
    buttons.forEach((btn) => btn.remove());

    // إزالة الأيقونات المخفية في الطباعة
    const hiddenIcons = tableClone.querySelectorAll(
      '.d-none, [style*="display: none"]'
    );
    hiddenIcons.forEach((icon) => icon.remove());

    // إظهار جميع العناصر المخفية
    const hiddenElements = tableClone.querySelectorAll('[class*="d-none"]');
    hiddenElements.forEach((el) => {
      el.classList.remove('d-none', 'd-md-none');
      el.classList.add('d-block');
    });

    // تنظيف classes Bootstrap التي قد تؤثر على الطباعة
    const allElements = tableClone.querySelectorAll('*');
    allElements.forEach((el) => {
      // إزالة classes responsive التي تخفي العناصر
      el.classList.remove('d-md-none', 'd-lg-none', 'd-xl-none');
      // إزالة classes flex التي قد تسبب مشاكل
      if (
        el instanceof HTMLElement &&
        el.classList.contains('d-flex') &&
        el.tagName !== 'TABLE' &&
        el.tagName !== 'TR'
      ) {
        el.style.display = 'block';
      }
    });

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Print Table</title>
          <meta charset="UTF-8">
          <style>
            * {
              box-sizing: border-box;
              margin: 0;
              padding: 0;
            }
            body {
              font-family: Arial, sans-serif;
              direction: ltr;
              padding: 20px;
              font-size: 12px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              border-spacing: 0;
              margin: 0 auto;
              page-break-inside: auto;
            }
            thead {
              display: table-header-group;
            }
            tbody {
              display: table-row-group;
            }
            tr {
              display: table-row;
              page-break-inside: avoid;
              page-break-after: auto;
            }
            th, td {
              display: table-cell;
              border: 1px solid #ddd;
              padding: 8px 12px;
              text-align: left;
              vertical-align: middle;
            }
            th {
              background-color: #f2f2f2;
              font-weight: bold;
              color: #333;
            }
            td {
              background-color: #fff;
            }
            tr:nth-child(even) td {
              background-color: #f9f9f9;
            }
            .badge {
              display: inline-block;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 11px;
              font-weight: normal;
            }
            .text-center {
              text-align: center;
            }
            .text-right {
              text-align: right;
            }
            button, .btn, .actions {
              display: none !important;
            }
            @media print {
              body {
                margin: 0;
                padding: 10px;
              }
              table {
                font-size: 11px;
              }
              th, td {
                padding: 6px 10px;
              }
              @page {
                margin: 1cm;
              }
            }
          </style>
        </head>
        <body>
          ${tableClone.outerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();

    // انتظار تحميل الصفحة قبل الطباعة
    setTimeout(() => {
      printWindow.print();
      // إغلاق النافذة بعد الطباعة
      setTimeout(() => {
        printWindow.close();
      }, 100);
    }, 250);
  }

  /**
   * الحصول على قيمة متداخلة من كائن
   */
  private getNestedValue(obj: unknown, path: string): unknown {
    return path.split('.').reduce((current: unknown, prop: string) => {
      if (
        current &&
        typeof current === 'object' &&
        current !== null &&
        prop in current
      ) {
        return (current as Record<string, unknown>)[prop];
      }
      return undefined;
    }, obj);
  }
}
