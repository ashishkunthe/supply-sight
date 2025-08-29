import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { TRANSFER_STOCK, UPDATE_DEMAND } from "../queries/mutation";
import { GET_PRODUCTS } from "../queries/product";

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
}

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductDrawer({ product, onClose }: Props) {
  const [newDemand, setNewDemand] = useState<number>(product?.demand || 0);
  const [transferTo, setTransferTo] = useState<string>("");
  const [qty, setQty] = useState<number>(0);

  const [updateDemand] = useMutation(UPDATE_DEMAND, {
    refetchQueries: [{ query: GET_PRODUCTS }],
    awaitRefetchQueries: true,
  });

  const [transferStock] = useMutation(TRANSFER_STOCK, {
    refetchQueries: [{ query: GET_PRODUCTS }],
    awaitRefetchQueries: true,
  });

  if (!product) return null;

  const handleDemandUpdate = async () => {
    await updateDemand({ variables: { id: product.id, demand: newDemand } });
    onClose(); // close after update
  };

  const handleStockTransfer = async () => {
    await transferStock({
      variables: {
        id: product.id,
        from: product.warehouse,
        to: transferTo,
        qty,
      },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex justify-end bg-black/30">
      <div className="w-96 bg-white shadow-xl h-full p-6 overflow-y-auto">
        <button onClick={onClose} className="mb-4 text-red-500">
          ✖ Close
        </button>

        {/* Product Details */}
        <h2 className="text-xl font-bold mb-2">{product.name}</h2>
        <p className="text-sm text-gray-500 mb-4">SKU: {product.sku}</p>
        <p className="mb-2">Warehouse: {product.warehouse}</p>
        <p className="mb-2">Stock: {product.stock}</p>
        <p className="mb-4">Demand: {product.demand}</p>

        {/* Update Demand Form */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Update Demand</h3>
          <input
            type="number"
            className="border rounded-lg px-3 py-2 w-full mb-2"
            value={newDemand}
            onChange={(e) => setNewDemand(Number(e.target.value))}
          />
          <button
            onClick={handleDemandUpdate}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
          >
            Save Demand
          </button>
        </div>

        {/* Transfer Stock Form */}
        <div>
          <h3 className="font-semibold mb-2">Transfer Stock</h3>
          <input
            type="text"
            placeholder="To Warehouse Code"
            className="border rounded-lg px-3 py-2 w-full mb-2"
            value={transferTo}
            onChange={(e) => setTransferTo(e.target.value)}
          />
          <input
            type="number"
            placeholder="Quantity"
            className="border rounded-lg px-3 py-2 w-full mb-2"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <button
            onClick={handleStockTransfer}
            className="bg-green-600 text-white px-4 py-2 rounded-lg w-full"
          >
            Transfer
          </button>
        </div>
      </div>
    </div>
  );
}
