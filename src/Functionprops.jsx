export default function FunctionProps({label, handleClick}) {
    return <button onClick={handleClick}> {label} </button>
}