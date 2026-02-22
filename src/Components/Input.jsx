function Input(props){

    return(
        <div className="input">
            <label htmlFor={props.name}>{props.label}</label>
            <input type={props.type} name={props.name} id={props.name} placeholder={props.placeholder} value={props.value} onChange={props.onChange} onBlur={props.onBlur} />
        </div>
    )
}

export default Input;