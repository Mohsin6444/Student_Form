import { Controller } from "react-hook-form";
import Input from "../forminput/Input";
export default function Inputform({label,name,type,error,control}){
    return(
        <div className="input-field">
            <label htmlFor={name}>{label}<span>*</span></label>
            <Controller 
                name={name}
                control={control}
                render={({field}) =>{
                    return (
                        <Input 
                        name={name}
                        type={type}
                        value={field.value}
                        onChange={field.onChange}
                        error = {error}
                    />
                    )
                }}
            />
            {error && <p className="error-msg">{error.message}</p>}
        </div>  
    )
}