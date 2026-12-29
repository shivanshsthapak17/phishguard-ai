export default function TextInput({
    label,
    value,
    onChange,
    placeholder,
    rows = 1,
}) {
    return (
        <div className="mb-6">

            <label className="mb-2 block font-medium">
                {label}
            </label>

            {rows === 1 ? (

                <input
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
                />

            ) : (

                <textarea
                    rows={rows}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3"
                />

            )}

        </div>
    );
}