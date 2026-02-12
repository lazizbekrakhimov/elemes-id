const Button = ({ title, extraClass }) => {
    return (
        <button className={`rounded-[100px] font-medium text-[14px] leading-5.5 px-6 cursor-pointer py-2.5 text-white bg-[#8BAC3E] ${extraClass}`}>
            {title}
        </button>
    )
}

export default Button
