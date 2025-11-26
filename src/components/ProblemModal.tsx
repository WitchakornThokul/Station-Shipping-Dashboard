import { useState } from "react";

export default function ProblemModal({
  isOpen,
  onClose,
  productName,
  defaultMaxTrays,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
  defaultMaxTrays: number;
  onSubmit: (problemType: string, trays: number) => void;
}) {
  const [problemType, setProblemType] = useState<string>("วัตถุดิบหมด");
  const [qtyTrays, setQtyTrays] = useState<number>(0);

  // State is initialized when the component mounts; the component returns null when closed
  // so it will unmount and reset its local state automatically, therefore no effect is needed.

  if (!isOpen) return null;

  const handleTraysChange = (value: number) => {
    if (value < 0) value = 0;
    if (value > defaultMaxTrays) value = defaultMaxTrays;
    setQtyTrays(value);
  };

  const submit = () => {
    // ตรวจจำนวนถาดเฉพาะใน Modal
    if (qtyTrays <= 0 || qtyTrays > defaultMaxTrays) {
      alert("กรุณากรอกจำนวนถาดที่จะส่ง");
      return;
    }

    onSubmit(problemType, qtyTrays);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-full max-w-md p-5 rounded shadow">
        <h3 className="text-lg font-semibold mb-3">แจ้งปัญหา - {productName}</h3>

        {/* เลือกหัวข้อปัญหา */}
        <label className="block mb-3">
          <div className="text-sm">หัวข้อปัญหา</div>
          <select
            value={problemType}
            onChange={(e) => setProblemType(e.target.value)}
            className="w-full border px-3 py-2 rounded mt-1"
          >
            <option>วัตถุดิบหมด</option>
            <option>เครื่องเสีย</option>
            <option>ไหม้</option>
          </select>
        </label>

        {/* จำนวนถาด */}
        <label className="block mb-3">
          <div className="text-sm">จำนวนถาดที่มีปัญหา</div>
          <input
            type="number"
            min={0}
            max={defaultMaxTrays}
            step={1}
            value={qtyTrays}
            onChange={(e) => handleTraysChange(Number(e.target.value))}
            className="w-full border px-3 py-2 rounded mt-1"
          />
          <div className="text-xs text-gray-400 mt-1">
            สูงสุด: {defaultMaxTrays} ถาด
          </div>
        </label>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            ปิด
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            แจ้งปัญหา
          </button>
        </div>
      </div>
    </div>
  );
}
