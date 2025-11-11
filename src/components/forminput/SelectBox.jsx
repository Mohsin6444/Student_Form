
export default function SelectBox({ name, value, onChange, options, error }) {
  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      className={error ? "input-error" : ""}
    >
      <option value="" disabled>Select {name}</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
