type PriceTagProps = {
  price: number;
};

function PriceTag({ price }: PriceTagProps) {
  return (
    <div className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
      {price.toFixed(2)} €
    </div>
  );
}

export default PriceTag;
