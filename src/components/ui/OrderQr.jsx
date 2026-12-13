import { QRCodeSVG } from "qrcode.react";
import { formatCurrency } from "../../utils/currency";

export default function OrderQr({shopName,total}) {
  const amount = formatCurrency(total);
  return <QRCodeSVG
    value={["LOKALIN · DEMO QRIS",shopName,amount,"Tidak ada uang yang ditagih."].join("\n")}
    title={"QR rincian "+shopName+" "+amount}
    size={320} level="M" marginSize={4} className="mx-auto h-auto w-full"
  />;
}
