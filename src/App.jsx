import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

const FIELD_LABELS = {
  vkntckn: "Seller VKN/TCKN",
  avkntckn: "Buyer VKN/TCKN",
  senaryo: "Scenario",
  tip: "Type",
  tarih: "Date",
  no: "Invoice No",
  ettn: "ETTN (UUID)",
  parabirimi: "Currency",
  malhizmettoplam: "Subtotal",
  "kdvmatrah(0)": "VAT Base (0%)",
  "hesaplanankdv(0)": "Calculated VAT (0%)",
  vergidahil: "VAT Included",
  odenecek: "Amount Due",
};

const defaultData = {
  vkntckn: "1400654796",
  avkntckn: "22222222222",
  senaryo: "EARSIVFATURA",
  tip: "ISTISNA",
  tarih: "2026-03-24",
  no: "BNO2026000000020",
  ettn: "b4fc529c-5a51-460a-87fa-924fbfc5ecb7",
  parabirimi: "USD",
  malhizmettoplam: "182035.26",
  "kdvmatrah(0)": "182035.26",
  "hesaplanankdv(0)": "0.00",
  vergidahil: "182035.26",
  odenecek: "182035.26",
};

export default function App() {
  const [invoiceData, setInvoiceData] = useState(defaultData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData((prev) => ({ ...prev, [name]: value }));
  };

  // Stringify the data exactly as standard JSON for the QR code
  // Some scanners will word-wrap this automatically at the commas as seen in your screenshot.
  // If you explicitly want physical newlines in the QR code data, change this to:
  // const qrString = JSON.stringify(invoiceData).replace(/,/g, ',\n');
  const qrString = JSON.stringify(invoiceData);

  const downloadQR = () => {
    const canvas = document.getElementById("qr-canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `QR_${invoiceData.no}.png`;
    link.click();
  };

  return (
    <div style={styles.root}>
      {/* Background grain */}
      <div style={styles.grain} />

      <div style={styles.wrapper}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.badge}>e-Arşiv</div>
            <div>
              <h1 style={styles.title}>Invoice QR Generator</h1>
              <p style={styles.subtitle}>Turkish e-Invoice / QR Encoder</p>
            </div>
          </div>
          <div style={styles.invoiceChip}>
            <span style={styles.chipDot} />
            {invoiceData.no}
          </div>
        </header>

        <div style={styles.layout}>
          {/* LEFT: FORM (No Preview Tabs) */}
          <div style={styles.card}>
            <div style={styles.formBody}>
              <div style={styles.sectionTitle}>Invoice Details</div>
              <div style={styles.grid}>
                {Object.keys(defaultData).map((key) => (
                  <Field
                    key={key}
                    label={FIELD_LABELS[key] || key}
                    name={key}
                    value={invoiceData[key]}
                    onChange={handleChange}
                    wide={key === "ettn" || key === "no"}
                    highlight={key === "odenecek"}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: QR */}
          <div style={styles.qrCard}>
            <div style={styles.qrHeader}>
              <h2 style={styles.qrTitle}>QR Code</h2>
              <span style={styles.qrLevel}>Format: JSON</span>
            </div>

            <div style={styles.qrFrame}>
              <div
                style={{
                  ...styles.qrCorner,
                  top: -1,
                  left: -1,
                  borderWidth: "2px 0 0 2px",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  top: -1,
                  right: -1,
                  borderWidth: "2px 2px 0 0",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  bottom: -1,
                  left: -1,
                  borderWidth: "0 0 2px 2px",
                }}
              />
              <div
                style={{
                  ...styles.qrCorner,
                  bottom: -1,
                  right: -1,
                  borderWidth: "0 2px 2px 0",
                }}
              />

              <QRCodeCanvas
                id="qr-canvas"
                value={qrString}
                size={220}
                level="L"
                includeMargin={false}
                style={{ display: "block" }}
              />
            </div>

            {/* Summary */}
            <div style={styles.summary}>
              <SummaryRow label="Invoice" value={invoiceData.no} mono />
              <SummaryRow label="Date" value={invoiceData.tarih} />
              <SummaryRow
                label="Amount Due"
                value={`${invoiceData.parabirimi === "USD" ? "$" : ""}${Number(invoiceData.odenecek).toLocaleString("en-US", { minimumFractionDigits: 2 })}`}
                bold
              />
            </div>

            <button
              onClick={downloadQR}
              style={styles.downloadBtn}
              onMouseOver={(e) =>
                (e.currentTarget.style.transform = "translateY(-1px)")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              ↓ Download PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange, wide, highlight }) {
  return (
    <div
      style={{
        ...styles.fieldWrap,
        ...(wide ? styles.fieldWide : {}),
        ...(highlight ? styles.fieldHighlight : {}),
      }}
    >
      <label style={styles.label}>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        style={{
          ...styles.input,
          ...(highlight ? styles.inputHighlight : {}),
        }}
        onFocus={(e) => (e.target.style.borderColor = "#f59e0b")}
        onBlur={(e) =>
          (e.target.style.borderColor = highlight ? "#f59e0b40" : "#e5e7eb")
        }
      />
    </div>
  );
}

function SummaryRow({ label, value, mono, bold }) {
  return (
    <div style={styles.summaryRow}>
      <span style={styles.summaryLabel}>{label}</span>
      <span
        style={{
          ...styles.summaryValue,
          ...(mono ? { fontFamily: "monospace", fontSize: "11px" } : {}),
          ...(bold ? { fontWeight: "700", color: "#111" } : {}),
        }}
      >
        {value}
      </span>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    backgroundColor: "#fafaf8",
    fontFamily: "'Georgia', 'Times New Roman', serif",
    position: "relative",
    overflow: "hidden",
    padding: "32px 16px 48px",
  },
  grain: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat",
    backgroundSize: "128px",
    pointerEvents: "none",
    zIndex: 0,
  },
  wrapper: {
    maxWidth: "1080px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "28px",
    flexWrap: "wrap",
    gap: "12px",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  badge: {
    background: "#111",
    color: "#f5e642",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.08em",
    padding: "6px 10px",
    borderRadius: "4px",
    textTransform: "uppercase",
    fontFamily: "monospace",
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700",
    color: "#111",
    letterSpacing: "-0.02em",
  },
  subtitle: {
    margin: 0,
    fontSize: "13px",
    color: "#888",
    fontFamily: "monospace",
  },
  invoiceChip: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "100px",
    padding: "6px 14px",
    fontSize: "12px",
    fontFamily: "monospace",
    color: "#555",
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  chipDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    backgroundColor: "#22c55e",
    display: "inline-block",
  },
  layout: {
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  card: {
    flex: "1 1 540px",
    backgroundColor: "#fff",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    overflow: "hidden",
  },
  formBody: {
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  sectionTitle: {
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#9ca3af",
    fontFamily: "monospace",
    borderBottom: "1px solid #f0f0f0",
    paddingBottom: "12px",
    marginBottom: "-8px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  fieldWide: {
    gridColumn: "1 / -1",
  },
  fieldHighlight: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: "8px",
    padding: "12px",
    gridColumn: "1 / -1",
  },
  label: {
    fontSize: "11px",
    fontWeight: "600",
    color: "#6b7280",
    letterSpacing: "0.02em",
    fontFamily: "monospace",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "7px",
    fontSize: "13px",
    color: "#1f2937",
    outline: "none",
    fontFamily: "monospace",
    background: "#fafaf8",
    boxSizing: "border-box",
    transition: "border-color 0.15s",
  },
  inputHighlight: {
    borderColor: "#f59e0b40",
    background: "#fff",
    fontWeight: "700",
    fontSize: "15px",
  },
  qrCard: {
    flex: "0 1 300px",
    backgroundColor: "#fff",
    borderRadius: "14px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "24px",
  },
  qrHeader: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  qrTitle: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "700",
    color: "#111",
  },
  qrLevel: {
    fontSize: "10px",
    color: "#bbb",
    fontFamily: "monospace",
  },
  qrFrame: {
    position: "relative",
    padding: "16px",
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #f0f0f0",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
  },
  qrCorner: {
    position: "absolute",
    width: "16px",
    height: "16px",
    borderColor: "#111",
    borderStyle: "solid",
  },
  summary: {
    width: "100%",
    borderTop: "1px solid #f0f0f0",
    paddingTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: "11px",
    color: "#9ca3af",
    fontFamily: "monospace",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  summaryValue: {
    fontSize: "13px",
    color: "#374151",
    fontWeight: "500",
  },
  downloadBtn: {
    width: "100%",
    padding: "14px",
    background: "#111",
    color: "#f5e642",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
    letterSpacing: "0.02em",
    fontFamily: "monospace",
    transition: "transform 0.15s",
  },
};
