import { Controller } from "react-hook-form";
import Input from "../forminput/Input";
export default function Radioform({
  type,
  name,
  error,
  control,
  label,
  options,
}) {
  return (
    <div className="input-field">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="radio-options">
            {options.map((opt) => (
                <label key={opt.value}>
                <Input
                  name={field.name}
                  type={type}
                  value={opt.value}
                  onChange={field.onChange}
                  checked={field.value === opt.value}
                  error={error}
                />
                {opt.label}
              </label>
            ))}
          </div>
        )}
      />
      {error && <p className="error-msg">{error.message}</p>}
    </div>
  );
}
