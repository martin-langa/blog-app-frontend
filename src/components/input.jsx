
const Input = ({ onChange, type, content, placeholder }) => (
    <input 
        type={type} 
        onChange={onChange} 
        placeholder={placeholder} 
        className="px-6 py-2 border text-black max-w-fit "
    >
    {content}
    </input>
)

export { Input };