function ProfileStat({ label, value, isLast = false }) {
  return (
    <div
      className={`flex justify-between gap-4 ${
        isLast ? '' : 'border-b border-slate-100 dark:border-white/10 pb-3'
      }`}
    >
      <dt className="text-slate-500 dark:text-slate-400 font-mono">{label}</dt>
      <dd className="text-ink dark:text-white font-medium text-right break-all">{value}</dd>
    </div>
  );
}

export default ProfileStat;
