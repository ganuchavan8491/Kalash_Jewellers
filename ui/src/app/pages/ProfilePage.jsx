const user = {
  name: 'Priya Sharma',
  email: 'priya.sharma@example.com',
  phone: '+91 91377 51526',
  city: 'Navi Mumbai',
  membership: 'Gold Member',
};

function DetailRow({ label, value }) {
  return (
    <div className="rounded-lg bg-sand-50 px-3 py-2 dark:bg-zinc-800/60">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}

export function ProfilePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-serif text-4xl font-bold">My Profile</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Simple dummy customer profile.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <DetailRow label="Full Name" value={user.name} />
        <DetailRow label="Email" value={user.email} />
        <DetailRow label="Phone" value={user.phone} />
        <DetailRow label="City" value={user.city} />
        <DetailRow label="Membership" value={user.membership} />
      </div>
    </div>
  );
}
