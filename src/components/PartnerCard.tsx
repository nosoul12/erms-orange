export default function PartnerCard({
  logo,
  name,
}: {
  logo?: string;
  name: string;
}) {
  return (
    <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition bg-white text-center">
      {logo ? (
        <img
          src={logo}
          alt={name}
          className="h-12 mx-auto mb-4 object-contain"
        />
      ) : (
        <div className="text-3xl text-orange-700 font-bold mb-4">🏢</div>
      )}
      <p className="font-medium text-slate-700">{name}</p>
    </div>
  );
}
