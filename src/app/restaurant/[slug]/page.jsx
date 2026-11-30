
import Image from "next/image";
import { notFound } from "next/navigation";
import restaurantData from "@/data/restaurants.json";
import MenuItem from "@/components/MenuItem/MenuItem";

export default async function RestaurantPage({ params }) {
    const { slug } = await params;

    const restaurant = restaurantData.restaurants.find(
        (item) => item.slug === slug
    );

    if (!restaurant) {
        notFound();
    }

    const menuSections = [
        {
            title: "Entrées",
            items: restaurant.menu["entrées"],
        },
        {
            title: "Plats",
            items: restaurant.menu.plats,
        },
        {
            title: "Desserts",
            items: restaurant.menu.desserts,
        },
    ];

    let itemIndex = 0;

    return (
        <>
            <div className="heroImage">
                <Image
                    src={restaurant.image}
                    alt={`Restaurant ${restaurant.name}`}
                    fill
                    priority
                    className="image"
                    sizes="100vw"
                />
            </div>

            <main className="mainWrapper">
                <div className="contentWrapper">

                    <div className="restaurantHeader">
                        <h1 className="restaurantName">
                            {restaurant.name}
                        </h1>
                    </div>

                    <div className="menu">
                        {menuSections.map((section) => (
                            <section key={section.title}>
                                <h2 className="sectionTitle">
                                    {section.title}
                                </h2>

                                {section.items.map((item) => (
                                    <MenuItem
                                        key={item.nom}
                                        item={item}
                                        index={itemIndex++}
                                    />
                                ))}
                            </section>
                        ))}
                    </div>

                    <button className="orderButton" type="button">
                        Commander
                    </button>

                </div>
            </main>
        </>
    );
}
