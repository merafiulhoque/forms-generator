// lib/utils/pdfGenerator.ts
import { TDEntry, BillHeaderData } from '@/types';
import { numberToWords } from './numberToWords';
import { calculateTotals } from './calculations';

export async function generateTDBillPDF(
  entries: TDEntry[],
  headerData: BillHeaderData
): Promise<void> {
  const { default: jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" }); // Changed to landscape for more columns
  
  const { totalDeposit, totalIncentive } = calculateTotals(entries);
  const pw = 297, lm = 10, rm = 10, usable = pw - lm - rm; // A4 landscape width is 297mm
  let y = 15;

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const hline = (yy: number, x1: number = lm, x2: number = pw - rm) => {
    doc.setDrawColor(180);
    doc.setLineWidth(0.3);
    doc.line(x1, yy, x2, yy);
  };
  
  const vline = (x: number, y1: number, y2: number) => {
    doc.setDrawColor(180);
    doc.setLineWidth(0.3);
    doc.line(x, y1, x, y2);
  };

  // Header
  doc.setFillColor(230, 241, 251);
  doc.rect(lm, y, usable, 20, "F");
  doc.setDrawColor(24, 95, 165);
  doc.setLineWidth(0.5);
  doc.rect(lm, y, usable, 20);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(12, 68, 124);
  doc.text("INDIA POST", pw / 2, y + 7, { align: "center" });

  doc.setFontSize(8);
  doc.setTextColor(24, 95, 165);
  doc.text("BPM INCENTIVE BILL FOR TIME DEPOSIT ACCOUNT", pw / 2, y + 12, { align: "center" });

  doc.setFontSize(7.5);
  doc.setTextColor(40, 40, 40);
  const mthYr = `${headerData.month || "________"} ${headerData.year}`;
  doc.text(`Month: ${mthYr}`, pw / 2, y + 17, { align: "center" });
  y += 24;

  // BO/SO info box
  doc.setDrawColor(180);
  doc.setLineWidth(0.3);
  doc.rect(lm, y, usable, 9);
  vline(pw / 2, y, y + 9);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(90, 90, 90);
  doc.text("Branch Post Office (BO):", lm + 3, y + 3.5);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(20, 20, 20);
  doc.text(headerData.boName || "________________", lm + 3, y + 7.5);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(90, 90, 90);
  doc.text("Account with Sub Post Office (SO):", pw / 2 + 3, y + 3.5);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(20, 20, 20);
  doc.text(headerData.soName || "________________", pw / 2 + 3, y + 7.5);
  y += 12;

  // Table header - Updated with Account Open Date column
  const cols = [
    { label: "Sl.\nNo.", w: 10 },
    { label: "TD Account\nNumber", w: 30 },
    { label: "A/C Open\nDate", w: 22 }, // New column
    { label: "Name of\nDepositor", w: 45 },
    { label: "Deposit\nAmount (Rs.)", w: 28 },
    { label: "Term\n(Yrs)", w: 14 },
    { label: "Rate\n(%)", w: 14 },
    { label: "Incentive\nAmount (Rs.)", w: 28 },
  ];
  const rowH = 8;
  const hdrH = 12;

  const colX: number[] = [];
  let cx = lm;
  cols.forEach(c => { colX.push(cx); cx += c.w; });

  doc.setFillColor(12, 68, 124);
  doc.rect(lm, y, usable, hdrH, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.5);
  doc.setTextColor(255, 255, 255);
  cols.forEach((c, i) => {
    const lines = c.label.split("\n");
    lines.forEach((l, li) => {
      doc.text(l, colX[i] + c.w / 2, y + 3.5 + li * 3.5, { align: "center" });
    });
  });
  cols.forEach((c, i) => {
    if (i > 0) {
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.2);
      vline(colX[i], y, y + hdrH);
    }
  });
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.3);
  doc.rect(lm, y, usable, hdrH);
  y += hdrH;

  const pageBottom = 190; // Landscape gives more vertical space
  const renderRow = (e: TDEntry, i: number) => {
    if (y + rowH > pageBottom) {
      doc.addPage();
      y = 15;
      doc.setFillColor(12, 68, 124);
      doc.rect(lm, y, usable, hdrH, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(6.5);
      doc.setTextColor(255, 255, 255);
      cols.forEach((c, ci) => {
        const lines = c.label.split("\n");
        lines.forEach((l, li) => doc.text(l, colX[ci] + c.w / 2, y + 3.5 + li * 3.5, { align: "center" }));
      });
      cols.forEach((c, ci) => {
        if (ci > 0) {
          doc.setDrawColor(255, 255, 255);
          doc.setLineWidth(0.2);
          vline(colX[ci], y, y + hdrH);
        }
      });
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.3);
      doc.rect(lm, y, usable, hdrH);
      y += hdrH;
    }
    
    const bg = i % 2 === 0 ? [245, 248, 252] : [255, 255, 255];
    doc.setFillColor(bg[0], bg[1], bg[2]);
    doc.rect(lm, y, usable, rowH, "F");

    const amt = parseFloat(e.amount) || 0;
    const incentive = amt * e.rate / 100;

    const vals = [
      String(i + 1),
      e.acNo || "-",
      formatDate(e.acOpenDate),
      e.depositor || "-",
      amt > 0 ? amt.toLocaleString("en-IN", { minimumFractionDigits: 2 }) : "-",
      e.term + " Yr" + (e.term === "1" ? "" : "s"),
      e.rate + "%",
      incentive > 0 ? incentive.toLocaleString("en-IN", { minimumFractionDigits: 2 }) : "-",
    ];

    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(20, 20, 20);
    vals.forEach((v, vi) => {
      const align = vi === 3 ? "left" : vi >= 4 ? "right" : "center";
      const tx = align === "right" ? colX[vi] + cols[vi].w - 2 : align === "left" ? colX[vi] + 2 : colX[vi] + cols[vi].w / 2;
      doc.text(v, tx, y + rowH / 2 + 1.5, { align });
    });

    doc.setDrawColor(200);
    doc.setLineWidth(0.2);
    hline(y + rowH);
    cols.forEach((c, ci) => { if (ci > 0) vline(colX[ci], y, y + rowH); });
    doc.setDrawColor(180);
    doc.rect(lm, y, usable, rowH);
    y += rowH;
  };

  entries.forEach((e, i) => renderRow(e, i));

  // Total row
  if (y + rowH > pageBottom) { doc.addPage(); y = 15; }
  doc.setFillColor(230, 241, 251);
  doc.rect(lm, y, usable, rowH, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(12, 68, 124);
  doc.text("TOTAL", colX[0] + 2, y + rowH / 2 + 1.5);
  doc.text(
    totalDeposit.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
    colX[4] + cols[4].w - 2, y + rowH / 2 + 1.5, { align: "right" }
  );
  doc.text(
    totalIncentive.toLocaleString("en-IN", { minimumFractionDigits: 2 }),
    colX[7] + cols[7].w - 2, y + rowH / 2 + 1.5, { align: "right" }
  );
  doc.setDrawColor(24, 95, 165);
  doc.setLineWidth(0.4);
  doc.rect(lm, y, usable, rowH);
  cols.forEach((c, ci) => {
    if (ci > 0) {
      doc.setDrawColor(180);
      doc.setLineWidth(0.2);
      vline(colX[ci], y, y + rowH);
    }
  });
  y += rowH + 8;

  // Footer boxes
  const needSpace = 80;
  if (y + needSpace > pageBottom) { doc.addPage(); y = 15; }

  const footBox = (label: string, value: string, sigLabel: string, x: number, bw: number, yy: number) => {
    const primary = [30, 64, 124];
    const lightBg = [245, 248, 252];
    const border = [200, 210, 220];
    const textDark = [40, 40, 40];
    const textMuted = [120, 130, 140];

    doc.setFillColor(...(lightBg as [number, number, number]));
    doc.setDrawColor(...(border as [number, number, number]));
    doc.setLineWidth(0.4);
    doc.roundedRect(x, yy, bw, 20, 2, 2, "FD");

    const paddingX = 4;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(...(primary as [number, number, number]));
    doc.text(label.toUpperCase(), x + paddingX, yy + 5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...(textDark as [number, number, number]));
    doc.text(value, x + paddingX, yy + 10, { maxWidth: bw - 70 });

    const dividerX = x + bw - 68;
    doc.setDrawColor(220, 225, 230);
    doc.setLineWidth(0.2);
    doc.line(dividerX, yy + 3, dividerX, yy + 17);

    const sigX = x + bw - 64;
    const sigWidth = 60;

    doc.setDrawColor(180, 190, 200);
    doc.setLineWidth(0.3);
    doc.roundedRect(sigX, yy + 5, sigWidth, 10, 1.5, 1.5);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(6);
    doc.setTextColor(...(textMuted as [number, number, number]));
    doc.text(sigLabel, sigX + sigWidth / 2, yy + 18, { align: "center" });
  };

  footBox(
    "Total Incentive Amount Claimed:",
    `Rs. ${totalIncentive.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${numberToWords(totalIncentive)})`,
    "Signature of BPM",
    lm, usable, y
  );
  y += 23;

  footBox(
    "Verified Total Amount of Deposit:",
    `Rs. ${totalDeposit.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${numberToWords(totalDeposit)})`,
    "Signature of SPM",
    lm, usable, y
  );
  y += 23;

  footBox(
    "Approved and Credited — Incentive to BPM A/C No.:",
    `${headerData.bpmAcNo || "____________________"}   Amount: Rs. ${totalIncentive.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
    "Signature of SPM",
    lm, usable, y
  );
  y += 23;

  footBox(
    "BPM Received Incentive Amount:",
    `Rs. ${totalIncentive.toLocaleString("en-IN", { minimumFractionDigits: 2 })} (${numberToWords(totalIncentive)})`,
    "Signature of BPM",
    lm, usable, y
  );

  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${pages}`, pw / 2, 205, { align: "center" });
  }

  doc.save(`TD_Commission_${headerData.boName || "BO"}_${headerData.month}_${headerData.year}.pdf`);
}