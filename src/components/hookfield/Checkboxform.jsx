import { Controller } from "react-hook-form";

export default function Checkboxform({type, label, name, control, error, options }) {
  return (
    <div className="form-group">
      <label>{label}<span>*</span></label><br />
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const { value = [], onChange } = field;

          const handleCheckboxChange = (checkboxValue) => {
            const newValue = value.includes(checkboxValue)
              ? value.filter((v) => v !== checkboxValue)
              : [...value, checkboxValue];
            onChange(newValue);
          };

          return (
            <>
              {options.map((opt) => (
                <label key={opt.value}>
                  <input
                    type={type}
                    name={name}
                    value={opt.value}
                    checked={value.includes(opt.value)}
                    onChange={() => handleCheckboxChange(opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </>
          );
        }}
      />
      {error && <p className="error-msg">{error.message}</p>}
    </div>
  );
}
