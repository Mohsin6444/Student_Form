// components/formwrapper/SelectWrapper.js
import { Controller } from "react-hook-form";
import SelectBox from "../forminput/SelectBox";

export default function SelectWrapper({ label, name, control, options, error }) {
  return (
    <div className="input-field">
      <label htmlFor={name}>
        {label} <span>*</span>
      </label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <SelectBox
            name={name}
            value={field.value}
            onChange={field.onChange}
            options={options}
            error={error}
          />
        )}
      />
      {error && <p className="error-msg">{error.message}</p>}
    </div>
  );
}
