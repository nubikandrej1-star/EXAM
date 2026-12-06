export default function Loader({ label = 'Завантаження...' }: { label?: string }) { return <div className="loader-wrap"><span className="loader"/><span>{label}</span></div>; }
