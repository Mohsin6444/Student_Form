export default function Input({type,name,value,onChange,checked,error}){
    return(
        <input 
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            checked={checked}
            className={error ? "input-error" : ""}
        />
    );
}