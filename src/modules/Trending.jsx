import { CupcakeChoco, DonerKebab, DonutMilk, DonutUnicorn, KathiKebab, PizzaMeat, PizzaPaperoni, SalmonRoll } from "../assets/images/index"
import { Button } from "../components"
import TrendingCard from "../components/TrendingCard"

const Trending = () => {
    const trendingList = [
        { id: 1, image: PizzaPaperoni, title: "Pizza Paperoni", category: "Pizza", rating: 4 },
        { id: 2, image: PizzaMeat, title: "Pizza Meat", category: "Pizza", rating: 3 },
        { id: 3, image: DonerKebab, title: "Doner Kebab", category: "Kebab", rating: 5 },
        { id: 4, image: SalmonRoll, title: "Salmon Roll", category: "Salmon", rating: 4 },
        { id: 5, image: CupcakeChoco, title: "Cupcake Choco", category: "Cupcake", rating: 4 },
        { id: 6, image: DonutMilk, title: "Doughnut Milk", category: "Doughnut", rating: 5 },
        { id: 7, image: DonutUnicorn, title: "Doughnut Unicorn", category: "Doughnut", rating: 4 },
        { id: 8, image: KathiKebab, title: "Kathi Kebab", category: "Kebab", rating: 4 }
    ]

    return (
        <section className="py-10">
            <div className="containers">
                <h2 className="text-[#333333] text-[38px] font-semibold leading-12">
                    Browser Our Trending
                </h2>

                <span className="text-[#8BAC3E] text-[38px] font-semibold leading-12">
                    Receipt
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
                    {trendingList.map(item => (
                        <TrendingCard key={item.id} item={item} />
                    ))}
                </div>

                <div className="flex justify-center mt-17">
                    <Button extraClass={"duration-300 hover:bg-[#6f8c2f] hover:shadow-lg"} title={"All Receipt"} />
                </div>
            </div>
        </section>
    )
}

export default Trending
