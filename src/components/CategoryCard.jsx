const CategoryCard = ({ item }) => {
  return (
    <li className="
      flex flex-col items-center justify-center 
      bg-[#F0FEEB] rounded-lg
      hover:bg-[#e1fdd7] p-6
      transition-all duration-300 cursor-pointer
    ">
      <img src={item.icon} alt={item.title} className="w-16 h-16 mb-4" />
      <h3 className="text-[#333333] text-lg font-semibold">{item.title}</h3>
      <span className="text-[#8BAC3E] text-sm font-medium">{item.count}</span>
    </li>
  )
}

export default CategoryCard
