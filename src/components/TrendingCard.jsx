const TrendingCard = ({ item }) => {
  return (
    <div className="w-71.75 h-76.5 bg-[#E6F3F5] hover:bg-[#d8edf0] rounded-[17px] shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
      <img src={item.image} alt={item.title} className="w-30 h-30 rounded-md object-cover ml-4.5 mt-6.5" />
      <div className="p-4">
        <h3 className="text-[#333333] font-semibold text-[26px] leading-12.5">{item.title}</h3>
        <span className="text-[#8BAC3E] font-semibold leading-[100%] text-[18px]">{item.category}</span>
        <div className="flex items-center mt-4.75">
          {"⭐".repeat(item.rating)}
        </div>
      </div>
    </div>
  )
}

export default TrendingCard
