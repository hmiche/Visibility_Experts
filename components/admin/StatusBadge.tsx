export default function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending_payment: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    canceled: 'bg-red-100 text-red-800',
    draft: 'bg-gray-100 text-gray-800',
    published: 'bg-green-100 text-green-800',
  };
  return <span className={`inline-flex text-xs px-2 py-1 rounded-full ${colors[status] || 'bg-gray-100'}`}>{status}</span>;
}
