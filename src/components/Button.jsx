
export default function Button({children,type ="button",onClick,className}){
    return(
        <div className="btn">
            <button type={type} onClick={onClick} className={className}>
                {children}
            </button>
        </div>
    )
}