const NavItem = ({ item }) => {
    return (
        <a className="relative font-medium text-[14px] text-[#757575] duration-300 hover:text-[#8BAC3E]" href={item.path}>
            {item.name}
            {item.badge && <span className="absolute text-[8px] -right-3.75 -top-3.75 py-0.75 px-2 bg-[#E7462D] text-white rounded-lg">{item.badge}</span>}
        </a>
    )
}

export default NavItem
