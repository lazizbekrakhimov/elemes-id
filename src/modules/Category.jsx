import { Cupcake, Donut, Kebab, Pizza, Salmon } from "../assets/icons"
import { PrevNextButton, CategoryCard } from "../components/index"

const Category = () => {
    const categoryList = [
        { id: 1, icon: Cupcake, title: "Cupcake", count: "22 Items" },
        { id: 2, icon: Pizza, title: "Pizza", count: "25 Items" },
        { id: 3, icon: Kebab, title: "Kebab", count: "12 Items" },
        { id: 4, icon: Salmon, title: "Salmon", count: "22 Items" },
        { id: 5, icon: Donut, title: "Doughnut", count: "11 Items" }
    ]

    return (
        <section className="py-10">
            <div className="containers">
                <h2 className="text-[#333333] text-[38px] font-semibold leading-12">
                    Browser Our Category
                </h2>
                <span className="text-[#8BAC3E] text-[38px] font-semibold leading-12">
                    Receipt
                </span>
                <div className="mt-10">
                    <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {categoryList.map(item => (
                            <CategoryCard key={item.id} item={item} />
                        ))}
                    </ul>
                </div>
                <div className="flex justify-end gap-3.5 mt-12">
                    <PrevNextButton direction="prev" />
                    <PrevNextButton direction="next" />
                </div>
            </div>
        </section>
    )
}

export default Category
