export type Product = {
  id: string;
  name: string;
  stock: number;
  min_stock: number;
  max_stock: number;
  unit: string;
  piece_per_package: number;
  piece_per_tray: number;
  station: {
    1: number;
    2: number;
    3: number;
  };
  factory_id: number;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: string | null;
};

export type Production = {
  ID: number;
  product_id: string;
  factory_id: number;
  import_quantity: number;
  lost_quantity: number;
  export_quantity: number;
  status: string;
  station: number;
  shipping_time: string;
  start_time: string;
  end_time: string;
};
