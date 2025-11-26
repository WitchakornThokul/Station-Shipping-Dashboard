import { useState } from "react";
import type { Production, Product } from "../types";
import { piecesToTrays } from "../utils";
import ProblemModal from "./ProblemModal";

export default function ProductCard({
  prod,
  product,
}: {
  prod: Production;
  product?: Product;
}) {
  const [traysToSend, setTraysToSend] = useState<number>(0);
  const [openModal, setOpenModal] = useState(false);

  const piecePerTray = product?.piece_per_tray ?? 1;

  const totalPieces = prod.import_quantity;
  const produced = prod.export_quantity;
  const lost = prod.lost_quantity;

  const totalTrays = piecesToTrays(totalPieces, piecePerTray);

  const sendTime = new Date().toLocaleString("th-TH", { hour12: false });

  function handleSend() {
    if (traysToSend <= 0 || traysToSend > totalTrays) {
      alert("จำนวนไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
      return;
    }

    alert(
      `ส่งสินค้าเรียบร้อย\n\n` +
        `ProductName: ${product?.name}\n` +
        `Shipping Time: ${prod.shipping_time}\n` +
        `Factory: Factory ${prod.factory_id}\n` +
        `จำนวนถาดที่ส่ง: ${traysToSend} ถาด\n` +
        `Station ที่ส่ง: ${prod.station}\n` +
        `เวลาที่ส่ง: ${sendTime}`
    );

    setTraysToSend(0);
  }

  function handleProblemSubmit(problemType: string, trays: number) {
    alert(
      `แจ้งปัญหาเรียบร้อย\n\n` +
        `ProductName: ${product?.name}\n` +
        `Shipping Time: ${prod.shipping_time}\n` +
        `Factory: Factory ${prod.factory_id}\n` +
        `จำนวนถาดที่มีปัญหา: ${trays} ถาด\n` +
        `หัวข้อปัญหา: ${problemType}\n` +
        `Station ที่ส่ง: ${prod.station}\n` +
        `เวลาที่ส่ง: ${sendTime}`
    );

    setOpenModal(false);
  }

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col md:flex-row md:items-center md:justify-between">
      <div className="flex-1">
        <div className="text-lg font-medium">{product?.name}</div>

        <div className="text-sm text-gray-600 mt-1">
          Shipping time:{" "}
          <span className="font-semibold">{prod.shipping_time}</span>{" "}
          &nbsp;|&nbsp; Factory:{" "}
          <span className="font-semibold">Factory {prod.factory_id}</span>{" "}
          &nbsp;|&nbsp; Status:{" "}
          <span className="font-semibold">{prod.status}</span>
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
          <div>
            <div className="text-xs text-gray-500">จำนวนชิ้นทั้งหมด</div>
            <div className="font-semibold">{totalPieces} ชิ้น</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">จำนวนผลิตได้</div>
            <div className="font-semibold">{produced} ชิ้น</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">จำนวนเสีย</div>
            <div className="font-semibold">{lost} ชิ้น</div>
          </div>
          <div>
            <div className="text-xs text-gray-500">จำนวนถาด</div>
            <div className="font-semibold">{totalTrays} ถาด</div>
          </div>
        </div>
      </div>

      <div className="mt-4 md:mt-0 md:ml-6 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            step={1}
            value={traysToSend}
            onChange={(e) => setTraysToSend(Number(e.target.value))}
            className="w-24 border px-2 py-1 rounded"
            placeholder="ถาด"
          />
          <div className="text-sm">ถาด</div>
        </div>

        <button
          onClick={handleSend}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          ส่งสินค้า
        </button>

        <button
          onClick={() => setOpenModal(true)}
          className="px-3 py-2 border rounded hover:bg-gray-50"
        >
          แจ้งปัญหา
        </button>
      </div>

      <ProblemModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        productName={product?.name ?? ""}
        defaultMaxTrays={totalTrays} // เปลี่ยนจาก traysToSend เป็น totalTrays
        onSubmit={handleProblemSubmit}
      />
    </div>
  );
}
