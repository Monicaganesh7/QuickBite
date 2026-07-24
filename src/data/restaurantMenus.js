
const restaurantMenus = {
    1: {
        name: "KFC",
        description: "Finger Lickin' Good Chicken, Made Fresh Every Day.",
        logo: "https://i.pinimg.com/1200x/74/b6/01/74b601886056f28afe3c5ddc17d88a86.jpg",
        coverImage: "https://i.pinimg.com/1200x/1d/bf/52/1dbf52391ebd907ccd42944ecde456ee.jpg",
        rating: 4.4,
        totalRatings: "50K+",
        cuisines: [
            "Burger",
            "Fried Chicken",
            "Fast Food",
            "American"
        ],
        deliveryTime: "25-35 mins",
        costForTwo: "₹500 for two",
        location: "Chennai",
        offers: [
            "50% OFF up to ₹100",
            "Free Delivery above ₹299",
            "Buy 1 Get 1 on selected items"
        ],
        menu: [
            {
                id: 1,
                cuisine: "Fried Chicken",
                name: "Ultimate Savings Bucket",
                price: 699,
                rating: 4.8,
                description: "8 pcs Hot & Crispy Chicken",
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
            },
            {
                id: 2,
                cuisine: "Burger",
                name: "Zinger Burger",
                price: 199,
                rating: 4.7,
                description: "Crispy chicken fillet burger",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
            },
            {
                id: 3,
                cuisine: "Fast Food",
                name: "Chicken Popcorn Regular",
                price: 129,
                rating: 4.5,
                description: "Bite-sized chicken pieces",
                image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            },
            {
                id: 4,
                cuisine: "American",
                name: "Chocolate Lava Cake",
                price: 129,
                rating: 4.8,
                description: "Warm chocolate cake",
                image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e"
            },
            {
                id: 5,
                cuisine: "Burger",
                name: "Double Down Burger",
                price: 249,
                rating: 4.5,
                description: "Double chicken layers",
                image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
            },
            {
                id: 6,
                cuisine: "Fried Chicken",
                name: "4 pc Hot & Crispy Chicken",
                price: 399,
                rating: 4.5,
                description: "Signature crispy chicken",
                image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec"
            },
            {
                id: 7,
                cuisine: "American",
                name: "Pepsi",
                price: 60,
                rating: 4.1,
                description: "Chilled Pepsi",
                image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13"
            },
            {
                id: 8,
                cuisine: "Fast Food",
                name: "French Fries Regular",
                price: 99,
                rating: 4.2,
                description: "Crispy golden fries",
                image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
            },
            {
                id: 9,
                cuisine: "Fried Chicken",
                name: "Family Feast",
                price: 999,
                rating: 4.7,
                description: "Chicken, burgers & fries combo",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
            },
            {
                id: 10,
                cuisine: "Burger",
                name: "Veg Zinger Burger",
                price: 179,
                rating: 4.3,
                description: "Vegetarian delight",
                image: "https://images.unsplash.com/photo-1520072959219-c595dc870360"
            },
            {
                id: 11,
                cuisine: "Fast Food",
                name: "Classic Chicken Roll",
                price: 149,
                rating: 4.4,
                description: "Chicken wrapped in tortilla",
                image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            },
            {
                id: 12,
                cuisine: "American",
                name: "Cold Coffee",
                price: 99,
                rating: 4.4,
                description: "Creamy cold coffee",
                image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
            },
            {
                id: 13,
                cuisine: "Burger",
                name: "Chicken Cheese Burger",
                price: 219,
                rating: 4.6,
                description: "Loaded with cheese",
                image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add"
            },
            {
                id: 14,
                cuisine: "Fried Chicken",
                name: "6 pc Hot & Crispy Chicken",
                price: 549,
                rating: 4.6,
                description: "Perfect sharing bucket",
                image: "https://images.unsplash.com/photo-1562967914-608f82629710"
            },
            {
                id: 15,
                cuisine: "Fast Food",
                name: "Chicken Rice Bowl",
                price: 199,
                rating: 4.3,
                description: "Chicken with seasoned rice",
                image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
            },
            {
                id: 16,
                cuisine: "American",
                name: "Zinger Combo",
                price: 299,
                rating: 4.7,
                description: "Burger + fries + coke",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
            },
            {
                id: 17,
                cuisine: "Burger",
                name: "Smoky BBQ Burger",
                price: 229,
                rating: 4.5,
                description: "BBQ sauce & crispy chicken",
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
            },
            {
                id: 18,
                cuisine: "Fried Chicken",
                name: "8 pc Chicken Bucket",
                price: 699,
                rating: 4.7,
                description: "Large bucket for groups",
                image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2"
            },
            {
                id: 19,
                cuisine: "Fast Food",
                name: "Peri Peri Fries",
                price: 159,
                rating: 4.5,
                description: "Fries with peri peri seasoning",
                image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
            },
            {
                id: 20,
                cuisine: "American",
                name: "Chocolate Brownie",
                price: 99,
                rating: 4.6,
                description: "Rich chocolate brownie",
                image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
            },
            {
                id: 21,
                cuisine: "Burger",
                name: "Classic Chicken Burger",
                price: 189,
                rating: 4.4,
                description: "Juicy chicken patty burger",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
            },
            {
                id: 22,
                cuisine: "Fast Food",
                name: "Spicy Chicken Wrap",
                price: 199,
                rating: 4.5,
                description: "Spicy wrap loaded with chicken",
                image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85"
            },
            {
                id: 23,
                cuisine: "Fried Chicken",
                name: "Peri Peri Bucket",
                price: 749,
                rating: 4.6,
                description: "Spicy peri peri chicken",
                image: "https://images.unsplash.com/photo-1516684732162-798a0062be99"
            },
            {
                id: 24,
                cuisine: "American",
                name: "Chicken Bucket Combo",
                price: 599,
                rating: 4.8,
                description: "Chicken bucket + drinks",
                image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec"
            },
            {
                id: 25,
                cuisine: "Burger",
                name: "Crunchy Chicken Burger",
                price: 209,
                rating: 4.5,
                description: "Extra crispy chicken burger",
                image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
            },
            {
                id: 26,
                cuisine: "Fast Food",
                name: "Peri Peri Rice Bowl",
                price: 229,
                rating: 4.4,
                description: "Spicy peri peri rice bowl",
                image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
            },
            {
                id: 27,
                cuisine: "American",
                name: "Vanilla Sundae",
                price: 89,
                rating: 4.5,
                description: "Classic vanilla ice cream",
                image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
            },
            {
                id: 28,
                cuisine: "Fast Food",
                name: "Chicken Popcorn Large",
                price: 199,
                rating: 4.6,
                description: "Large serving popcorn chicken",
                image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
            },
            {
                id: 29,
                cuisine: "American",
                name: "Family Combo",
                price: 1199,
                rating: 4.9,
                description: "Full family meal",
                image: "https://images.unsplash.com/photo-1516684732162-798a0062be99"
            },
            {
                id: 30,
                cuisine: "Fast Food",
                name: "Classic Chicken Wrap",
                price: 189,
                rating: 4.4,
                description: "Chicken wrap with veggies",
                image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85"
            }
        ]
    },
    2: {
        name: "McDonald's",
        description: "I'm Lovin' It - Burgers, Fries & More.",
        logo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        rating: 4.4,
        totalRatings: "40K+",
        cuisines: ["Burgers", "Fries", "Beverages", "Desserts"],
        deliveryTime: "25-35 mins",
        costForTwo: "₹350 for two",
        location: "Chennai",
        offers: [
            "Free Fries on Orders Above ₹299",
            "20% OFF up to ₹75",
            "Buy 1 Get 1 Burger"
        ],
        menu: [
            { id: 1, cuisine: "Burgers", name: "McAloo Tikki Burger", price: 69, rating: 4.5, description: "India's favorite burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },

            { id: 13, cuisine: "Desserts", name: "McFlurry Oreo", price: 119, rating: 4.8, description: "Oreo ice cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },

            { id: 9, cuisine: "Beverages", name: "Coca Cola", price: 79, rating: 4.3, description: "Refreshing soft drink", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" },

            { id: 6, cuisine: "Fries", name: "French Fries Small", price: 69, rating: 4.4, description: "Golden crispy fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 2, cuisine: "Burgers", name: "McChicken Burger", price: 139, rating: 4.6, description: "Crispy chicken burger", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },

            { id: 14, cuisine: "Desserts", name: "Chocolate Sundae", price: 99, rating: 4.7, description: "Chocolate ice cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },

            { id: 10, cuisine: "Beverages", name: "Iced Tea", price: 89, rating: 4.2, description: "Cool iced tea", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },

            { id: 7, cuisine: "Fries", name: "French Fries Medium", price: 99, rating: 4.5, description: "Medium fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 3, cuisine: "Burgers", name: "McVeggie Burger", price: 129, rating: 4.4, description: "Veg patty burger", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360" },

            { id: 15, cuisine: "Desserts", name: "Hot Fudge Sundae", price: 119, rating: 4.8, description: "Fudge topped sundae", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },

            { id: 11, cuisine: "Beverages", name: "Cold Coffee", price: 109, rating: 4.5, description: "Creamy cold coffee", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c" },

            { id: 18, cuisine: "Fries", name: "Peri Peri Fries", price: 139, rating: 4.6, description: "Seasoned fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 4, cuisine: "Burgers", name: "Maharaja Mac Chicken", price: 269, rating: 4.8, description: "Big chicken burger", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" },

            { id: 12, cuisine: "Beverages", name: "Chocolate Shake", price: 149, rating: 4.7, description: "Rich chocolate shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699" },

            { id: 8, cuisine: "Fries", name: "French Fries Large", price: 129, rating: 4.7, description: "Large fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 5, cuisine: "Burgers", name: "Maharaja Mac Veg", price: 249, rating: 4.7, description: "Large veg burger", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },

            { id: 20, cuisine: "Desserts", name: "Brownie Sundae", price: 139, rating: 4.8, description: "Brownie with ice cream", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },

            { id: 19, cuisine: "Beverages", name: "Vanilla Shake", price: 149, rating: 4.6, description: "Creamy vanilla shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699" },

            { id: 16, cuisine: "Burgers", name: "Chicken Surprise Burger", price: 89, rating: 4.4, description: "Value chicken burger", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },

            { id: 17, cuisine: "Burgers", name: "Big Spicy Chicken Burger", price: 219, rating: 4.7, description: "Spicy chicken delight", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" }
        ]
    },
    3: {
        name: "Burger King",
        description: "Home of the Whopper.",
        logo: "https://images.unsplash.com/photo-1550547660-d9450f859349",
        coverImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
        rating: 4.2,
        totalRatings: "25K+",
        cuisines: ["Burgers", "Fast Food", "Beverages", "Desserts"],
        deliveryTime: "30-40 mins",
        costForTwo: "₹400 for two",
        location: "Vellore",
        offers: [
            "Free Coke with Whopper",
            "Flat ₹100 OFF",
            "2 Burgers at ₹199"
        ],
        menu: [
            { id: 1, cuisine: "Burgers", name: "Whopper", price: 199, rating: 4.8, description: "Signature flame grilled burger", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },

            { id: 10, cuisine: "Beverages", name: "Pepsi", price: 69, rating: 4.2, description: "Chilled Pepsi", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" },

            { id: 6, cuisine: "Fast Food", name: "King Fries", price: 99, rating: 4.5, description: "Classic fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 13, cuisine: "Desserts", name: "Chocolate Sundae", price: 99, rating: 4.7, description: "Chocolate ice cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },

            { id: 2, cuisine: "Burgers", name: "Chicken Whopper", price: 229, rating: 4.7, description: "Chicken version of Whopper", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },

            { id: 7, cuisine: "Fast Food", name: "Peri Peri Fries", price: 129, rating: 4.6, description: "Spicy fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },

            { id: 11, cuisine: "Beverages", name: "Cold Coffee", price: 119, rating: 4.5, description: "Creamy coffee", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c" },

            { id: 14, cuisine: "Desserts", name: "Brownie Sundae", price: 129, rating: 4.8, description: "Brownie with ice cream", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },

            { id: 3, cuisine: "Burgers", name: "Veg Whopper", price: 179, rating: 4.5, description: "Vegetarian Whopper", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360" },

            { id: 8, cuisine: "Fast Food", name: "Chicken Nuggets 6 pcs", price: 149, rating: 4.7, description: "Juicy chicken nuggets", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },

            { id: 12, cuisine: "Beverages", name: "Chocolate Shake", price: 149, rating: 4.7, description: "Chocolate milkshake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699" },

            { id: 15, cuisine: "Desserts", name: "Vanilla Sundae", price: 89, rating: 4.6, description: "Vanilla delight", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },

            { id: 4, cuisine: "Burgers", name: "Crispy Veg Burger", price: 99, rating: 4.3, description: "Crunchy veg burger", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360" },

            { id: 18, cuisine: "Fast Food", name: "Chicken Popcorn", price: 159, rating: 4.5, description: "Crispy popcorn chicken", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },

            { id: 19, cuisine: "Beverages", name: "Mango Shake", price: 149, rating: 4.5, description: "Refreshing mango shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699" },

            { id: 20, cuisine: "Desserts", name: "Choco Lava Cake", price: 119, rating: 4.8, description: "Molten chocolate cake", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e" },

            { id: 5, cuisine: "Burgers", name: "Chicken Crisper", price: 119, rating: 4.5, description: "Crispy chicken burger", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },

            { id: 9, cuisine: "Fast Food", name: "Chicken Nuggets 9 pcs", price: 199, rating: 4.8, description: "Large nuggets pack", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },

            { id: 16, cuisine: "Burgers", name: "Double Chicken Whopper", price: 289, rating: 4.8, description: "Double patty Whopper", image: "https://images.unsplash.com/photo-1550547660-d9450f859349" },

            { id: 17, cuisine: "Burgers", name: "Cheese Whopper", price: 249, rating: 4.7, description: "Whopper with cheese", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" }
        ]
    },
    4: {
        id: 4,
        name: "Domino's Pizza",
        description: "Freshly baked pizzas delivered hot and fast.",
        logo: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        coverImage: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        rating: 4.5,
        totalRatings: "30K+",
        cuisines: ["Pizza", "Italian", "Garlic Breads", "Beverages", "Desserts"],
        deliveryTime: "20-30 mins",
        costForTwo: "₹500 for two",
        location: "Nellukara",
        offers: [
            "Buy 1 Get 1 Free Pizza",
            "20% OFF up to ₹100",
            "Free Garlic Bread on Orders Above ₹499"
        ],
        menu: [
            { id: 1, cuisine: "Pizza", name: "Margherita", price: 199, rating: 4.5, description: "Classic cheese pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },

            { id: 2, cuisine: "Garlic Breads", name: "Stuffed Garlic Bread", price: 149, rating: 4.6, description: "Cheesy garlic bread", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff" },

            { id: 3, cuisine: "Beverages", name: "Pepsi", price: 69, rating: 4.2, description: "Chilled Pepsi", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" },

            { id: 4, cuisine: "Desserts", name: "Choco Lava Cake", price: 109, rating: 4.8, description: "Molten chocolate cake", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e" },

            { id: 5, cuisine: "Pizza", name: "Farmhouse Pizza", price: 349, rating: 4.7, description: "Loaded veggie pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },

            { id: 6, cuisine: "Italian", name: "Veg Pasta", price: 229, rating: 4.4, description: "Creamy Italian pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },

            { id: 7, cuisine: "Pizza", name: "Pepper Barbecue Chicken", price: 399, rating: 4.8, description: "BBQ chicken pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },

            { id: 8, cuisine: "Desserts", name: "Chocolate Mousse", price: 119, rating: 4.6, description: "Rich chocolate dessert", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },

            { id: 9, cuisine: "Garlic Breads", name: "Cheese Garlic Sticks", price: 169, rating: 4.5, description: "Cheesy garlic sticks", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff" },

            { id: 10, cuisine: "Beverages", name: "7UP", price: 69, rating: 4.3, description: "Refreshing soft drink", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" }
        ]
    },

    5: {
        id: 5,
        name: "Pizza Hut",
        description: "Delicious pizzas made with premium ingredients.",
        logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
        coverImage: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
        rating: 4.4,
        totalRatings: "28K+",
        cuisines: ["Pizza", "Italian", "Starters", "Beverages", "Desserts"],
        deliveryTime: "25-35 mins",
        costForTwo: "₹550 for two",
        location: "Chennai",
        offers: [
            "Flat ₹150 OFF",
            "Free Dessert on Combo Orders",
            "2 Medium Pizzas at ₹499"
        ],
        menu: [
            { id: 1, cuisine: "Pizza", name: "Veggie Supreme", price: 329, rating: 4.6, description: "Loaded vegetable pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },

            { id: 2, cuisine: "Starters", name: "Cheese Garlic Bread", price: 159, rating: 4.5, description: "Cheesy garlic bread", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff" },

            { id: 3, cuisine: "Desserts", name: "Chocolate Brownie", price: 129, rating: 4.8, description: "Warm chocolate brownie", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },

            { id: 4, cuisine: "Beverages", name: "Mountain Dew", price: 79, rating: 4.2, description: "Refreshing soft drink", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" },

            { id: 5, cuisine: "Pizza", name: "Chicken Supreme", price: 399, rating: 4.7, description: "Loaded chicken pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },

            { id: 6, cuisine: "Italian", name: "White Sauce Pasta", price: 249, rating: 4.5, description: "Creamy white sauce pasta", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },

            { id: 7, cuisine: "Starters", name: "Chicken Wings", price: 199, rating: 4.7, description: "Spicy chicken wings", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },

            { id: 8, cuisine: "Desserts", name: "Choco Lava Cake", price: 119, rating: 4.8, description: "Molten lava cake", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e" },

            { id: 9, cuisine: "Pizza", name: "Paneer Makhani Pizza", price: 369, rating: 4.6, description: "Indian style pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38" },

            { id: 10, cuisine: "Beverages", name: "Pepsi", price: 79, rating: 4.3, description: "Chilled Pepsi", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13" }
        ]
    },

    6: {
        id: 6,
        name: "Subway",
        description: "Eat fresh with healthy sandwiches and wraps.",
        logo: "https://images.unsplash.com/photo-1509722747041-616f39b57569",
        coverImage: "https://images.unsplash.com/photo-1509722747041-616f39b57569",
        rating: 4.3,
        totalRatings: "18K+",
        cuisines: ["Sandwiches", "Healthy Food", "Wraps", "Salads", "Beverages"],
        deliveryTime: "20-30 mins",
        costForTwo: "₹350 for two",
        location: "Vellore",
        offers: [
            "Free Cookie with Footlong",
            "20% OFF on Combo Meals",
            "Buy 2 Subs Get 1 Free"
        ],
        menu: [
            { id: 1, cuisine: "Sandwiches", name: "Veggie Delite", price: 199, rating: 4.5, description: "Fresh veggie sandwich", image: "https://images.unsplash.com/photo-1509722747041-616f39b57569" },

            { id: 2, cuisine: "Wraps", name: "Paneer Tikka Wrap", price: 249, rating: 4.6, description: "Spicy paneer wrap", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828" },

            { id: 3, cuisine: "Salads", name: "Chicken Salad", price: 269, rating: 4.5, description: "Healthy chicken salad", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c" },

            { id: 4, cuisine: "Beverages", name: "Iced Tea", price: 79, rating: 4.3, description: "Refreshing iced tea", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },

            { id: 5, cuisine: "Healthy Food", name: "Turkey Sandwich", price: 299, rating: 4.7, description: "Protein-rich turkey sub", image: "https://images.unsplash.com/photo-1509722747041-616f39b57569" },

            { id: 6, cuisine: "Sandwiches", name: "Chicken Teriyaki Sub", price: 319, rating: 4.8, description: "Popular chicken sub", image: "https://images.unsplash.com/photo-1509722747041-616f39b57569" },

            { id: 7, cuisine: "Wraps", name: "Chicken Seekh Wrap", price: 279, rating: 4.6, description: "Spicy chicken wrap", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828" },

            { id: 8, cuisine: "Salads", name: "Veggie Salad", price: 219, rating: 4.4, description: "Fresh vegetable salad", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c" },

            { id: 9, cuisine: "Healthy Food", name: "Paneer Sub", price: 259, rating: 4.5, description: "High-protein paneer sandwich", image: "https://images.unsplash.com/photo-1509722747041-616f39b57569" },

            { id: 10, cuisine: "Beverages", name: "Cold Coffee", price: 99, rating: 4.5, description: "Creamy cold coffee", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c" }
        ]
    },
    7: {
    name: "Taco Bell",
    description: "Live Más with bold Mexican flavors and crunchy delights.",
    logo: "https://images.unsplash.com/photo-1565299507177-b0ac66763828",
    coverImage: "https://images.unsplash.com/photo-1565299507177-b0ac66763828",
    rating: 4.2,
    totalRatings: "22K+",
    cuisines: ["Mexican", "Fast Food", "Tacos", "Burritos", "Beverages"],
    deliveryTime: "25-35 mins",
    costForTwo: "₹450 for two",
    location: "Chennai",
    offers: [
        "Free Taco on Orders Above ₹299",
        "20% OFF up to ₹100",
        "2 Burritos at ₹249"
    ],
    menu: [
        {
            id: 1,
            cuisine: "Tacos",
            name: "Crunchy Chicken Taco",
            price: 129,
            rating: 4.6,
            description: "Crispy taco with seasoned chicken",
            image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85"
        },

        {
            id: 2,
            cuisine: "Beverages",
            name: "Pepsi",
            price: 69,
            rating: 4.2,
            description: "Refreshing soft drink",
            image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13"
        },

        {
            id: 3,
            cuisine: "Burritos",
            name: "Chicken Burrito",
            price: 219,
            rating: 4.7,
            description: "Loaded chicken burrito",
            image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
        },

        {
            id: 4,
            cuisine: "Fast Food",
            name: "Nachos Supreme",
            price: 149,
            rating: 4.5,
            description: "Crunchy nachos with cheese",
            image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d"
        },

        {
            id: 5,
            cuisine: "Mexican",
            name: "Mexican Rice Bowl",
            price: 249,
            rating: 4.7,
            description: "Rice bowl with Mexican spices",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
        },

        {
            id: 6,
            cuisine: "Tacos",
            name: "Veg Crunch Taco",
            price: 109,
            rating: 4.4,
            description: "Crunchy vegetarian taco",
            image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85"
        },

        {
            id: 7,
            cuisine: "Burritos",
            name: "Paneer Burrito",
            price: 199,
            rating: 4.5,
            description: "Spicy paneer burrito",
            image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
        },

        {
            id: 8,
            cuisine: "Beverages",
            name: "Iced Tea",
            price: 89,
            rating: 4.3,
            description: "Cool and refreshing tea",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
        },

        {
            id: 9,
            cuisine: "Fast Food",
            name: "Cheesy Fries",
            price: 139,
            rating: 4.6,
            description: "Loaded cheese fries",
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877"
        },

        {
            id: 10,
            cuisine: "Mexican",
            name: "Chicken Quesadilla",
            price: 229,
            rating: 4.8,
            description: "Cheesy grilled quesadilla",
            image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9"
        }
    ]
},
8: {
    name: "Starbucks",
    description: "Handcrafted coffee, refreshing beverages, and delightful treats.",
    logo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    coverImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    rating: 4.6,
    totalRatings: "35K+",
    cuisines: ["Coffee", "Desserts", "Frappuccino", "Bakery", "Beverages"],
    deliveryTime: "20-30 mins",
    costForTwo: "₹600 for two",
    location: "Bangalore",
    offers: [
        "Buy 1 Get 1 Frappuccino",
        "Free Brownie on Orders Above ₹499",
        "20% OFF up to ₹120"
    ],
    menu: [
        {
            id: 1,
            cuisine: "Coffee",
            name: "Caffè Latte",
            price: 299,
            rating: 4.7,
            description: "Rich espresso with steamed milk",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 2,
            cuisine: "Bakery",
            name: "Chocolate Croissant",
            price: 189,
            rating: 4.5,
            description: "Buttery croissant with chocolate filling",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff"
        },

        {
            id: 3,
            cuisine: "Frappuccino",
            name: "Java Chip Frappuccino",
            price: 349,
            rating: 4.8,
            description: "Chocolate chip blended coffee",
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699"
        },

        {
            id: 4,
            cuisine: "Desserts",
            name: "Chocolate Brownie",
            price: 199,
            rating: 4.7,
            description: "Rich and fudgy brownie",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
        },

        {
            id: 5,
            cuisine: "Beverages",
            name: "Iced Peach Tea",
            price: 249,
            rating: 4.5,
            description: "Refreshing peach-flavored iced tea",
            image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
        },

        {
            id: 6,
            cuisine: "Coffee",
            name: "Cappuccino",
            price: 289,
            rating: 4.6,
            description: "Espresso topped with foamed milk",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 7,
            cuisine: "Frappuccino",
            name: "Caramel Frappuccino",
            price: 369,
            rating: 4.8,
            description: "Creamy caramel blended beverage",
            image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699"
        },

        {
            id: 8,
            cuisine: "Bakery",
            name: "Blueberry Muffin",
            price: 179,
            rating: 4.6,
            description: "Soft muffin loaded with blueberries",
            image: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
        },

        {
            id: 9,
            cuisine: "Desserts",
            name: "New York Cheesecake",
            price: 229,
            rating: 4.8,
            description: "Creamy classic cheesecake",
            image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad"
        },

        {
            id: 10,
            cuisine: "Beverages",
            name: "Mango Dragonfruit Refresher",
            price: 299,
            rating: 4.7,
            description: "Fruity and refreshing cooler",
            image: "https://images.unsplash.com/photo-1544145945-f90425340c7e"
        }
    ]
},
9: {
    name: "Cafe Coffee Day",
    description: "A lot can happen over coffee.",
    logo: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    coverImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    rating: 4.3,
    totalRatings: "18K+",
    cuisines: ["Coffee", "Snacks", "Beverages", "Desserts", "Sandwiches"],
    deliveryTime: "20-30 mins",
    costForTwo: "₹400 for two",
    location: "Chennai",
    offers: [
        "Buy 1 Get 1 Coffee",
        "Free Brownie on Orders Above ₹399",
        "20% OFF up to ₹100"
    ],
    menu: [
        {
            id: 1,
            cuisine: "Coffee",
            name: "Cappuccino",
            price: 199,
            rating: 4.6,
            description: "Classic frothy cappuccino",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 2,
            cuisine: "Snacks",
            name: "Veg Puff",
            price: 79,
            rating: 4.3,
            description: "Crispy vegetable puff",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff"
        },

        {
            id: 3,
            cuisine: "Desserts",
            name: "Chocolate Brownie",
            price: 129,
            rating: 4.7,
            description: "Rich chocolate brownie",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
        },

        {
            id: 4,
            cuisine: "Beverages",
            name: "Cold Coffee",
            price: 189,
            rating: 4.6,
            description: "Creamy chilled coffee",
            image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
        },

        {
            id: 5,
            cuisine: "Sandwiches",
            name: "Veg Sandwich",
            price: 149,
            rating: 4.5,
            description: "Fresh vegetable sandwich",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569"
        },

        {
            id: 6,
            cuisine: "Coffee",
            name: "Café Latte",
            price: 219,
            rating: 4.7,
            description: "Espresso with steamed milk",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 7,
            cuisine: "Snacks",
            name: "Garlic Bread",
            price: 119,
            rating: 4.4,
            description: "Toasted garlic bread",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff"
        },

        {
            id: 8,
            cuisine: "Desserts",
            name: "Blueberry Cheesecake",
            price: 199,
            rating: 4.8,
            description: "Creamy blueberry cheesecake",
            image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad"
        },

        {
            id: 9,
            cuisine: "Beverages",
            name: "Mango Smoothie",
            price: 169,
            rating: 4.5,
            description: "Refreshing mango smoothie",
            image: "https://images.unsplash.com/photo-1544145945-f90425340c7e"
        },

        {
            id: 10,
            cuisine: "Sandwiches",
            name: "Chicken Sandwich",
            price: 199,
            rating: 4.6,
            description: "Grilled chicken sandwich",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569"
        }
    ]
},
10: {
    name: "Barista",
    description: "Brewing happiness one cup at a time.",
    logo: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    coverImage: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    rating: 4.2,
    totalRatings: "15K+",
    cuisines: ["Coffee", "Cafe", "Bakery", "Desserts", "Beverages"],
    deliveryTime: "25-35 mins",
    costForTwo: "₹450 for two",
    location: "Bangalore",
    offers: [
        "Free Cookie with Any Coffee",
        "15% OFF on Orders Above ₹299",
        "Buy 2 Coffees Get 1 Free"
    ],
    menu: [
        {
            id: 1,
            cuisine: "Coffee",
            name: "Espresso",
            price: 179,
            rating: 4.6,
            description: "Strong and rich espresso",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 2,
            cuisine: "Bakery",
            name: "Chocolate Muffin",
            price: 149,
            rating: 4.5,
            description: "Soft chocolate muffin",
            image: "https://images.unsplash.com/photo-1551024601-bec78aea704b"
        },

        {
            id: 3,
            cuisine: "Desserts",
            name: "Red Velvet Cake",
            price: 229,
            rating: 4.8,
            description: "Moist red velvet cake",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
        },

        {
            id: 4,
            cuisine: "Beverages",
            name: "Cold Coffee",
            price: 199,
            rating: 4.6,
            description: "Iced coffee delight",
            image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c"
        },

        {
            id: 5,
            cuisine: "Cafe",
            name: "Veg Club Sandwich",
            price: 189,
            rating: 4.5,
            description: "Loaded club sandwich",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569"
        },

        {
            id: 6,
            cuisine: "Coffee",
            name: "Cappuccino",
            price: 209,
            rating: 4.7,
            description: "Creamy cappuccino",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
        },

        {
            id: 7,
            cuisine: "Bakery",
            name: "Butter Croissant",
            price: 169,
            rating: 4.4,
            description: "Fresh buttery croissant",
            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff"
        },

        {
            id: 8,
            cuisine: "Desserts",
            name: "Chocolate Brownie",
            price: 149,
            rating: 4.7,
            description: "Warm fudgy brownie",
            image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
        },

        {
            id: 9,
            cuisine: "Beverages",
            name: "Mojito Cooler",
            price: 179,
            rating: 4.5,
            description: "Refreshing mint cooler",
            image: "https://images.unsplash.com/photo-1544145945-f90425340c7e"
        },

        {
            id: 10,
            cuisine: "Cafe",
            name: "Chicken Panini",
            price: 229,
            rating: 4.6,
            description: "Grilled chicken panini",
            image: "https://images.unsplash.com/photo-1509722747041-616f39b57569"
        }
    ]
},
11: {
  name: "Saravana Bhavan",
  description: "Authentic South Indian meals prepared fresh with traditional flavors.",
  logo: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
  coverImage: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
  rating: 4.7,
  totalRatings: "100K+",
  cuisines: [
    "South Indian",
    "Desserts"
  ],
  deliveryTime: "30-40 mins",
  costForTwo: "₹300 for two",
  location: "Chennai",
  offers: [
    "20% OFF up to ₹100",
    "Free Filter Coffee on orders above ₹399",
    "Free Delivery above ₹249"
  ],
  menu: [
    {
      id: 1,
      cuisine: "South Indian",
      name: "Mini Tiffin",
      price: 199,
      rating: 4.8,
      description: "Idli, Vada, Pongal, Dosa & Kesari",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 2,
      cuisine: "South Indian",
      name: "Masala Dosa",
      price: 120,
      rating: 4.9,
      description: "Crispy dosa with potato masala",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 3,
      cuisine: "South Indian",
      name: "Plain Dosa",
      price: 90,
      rating: 4.6,
      description: "Golden crispy dosa",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 4,
      cuisine: "South Indian",
      name: "Ghee Roast",
      price: 160,
      rating: 4.8,
      description: "Extra crispy ghee roast dosa",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921"
    },
    {
      id: 5,
      cuisine: "South Indian",
      name: "Idli (2 pcs)",
      price: 60,
      rating: 4.7,
      description: "Soft steamed idlis",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },
    {
      id: 6,
      cuisine: "South Indian",
      name: "Medu Vada",
      price: 70,
      rating: 4.6,
      description: "Crispy urad dal vada",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 7,
      cuisine: "South Indian",
      name: "Pongal",
      price: 110,
      rating: 4.7,
      description: "Creamy ven pongal with ghee",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 8,
      cuisine: "South Indian",
      name: "Poori Masala",
      price: 120,
      rating: 4.5,
      description: "Fluffy pooris with potato masala",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 9,
      cuisine: "South Indian",
      name: "Rava Dosa",
      price: 140,
      rating: 4.7,
      description: "Crispy semolina dosa",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921"
    },
    {
      id: 10,
      cuisine: "South Indian",
      name: "Onion Uttapam",
      price: 150,
      rating: 4.6,
      description: "Soft uttapam with onions",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 11,
      cuisine: "South Indian",
      name: "Tomato Rice",
      price: 140,
      rating: 4.5,
      description: "Traditional tomato rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 12,
      cuisine: "South Indian",
      name: "Curd Rice",
      price: 130,
      rating: 4.8,
      description: "Refreshing curd rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 13,
      cuisine: "South Indian",
      name: "Lemon Rice",
      price: 130,
      rating: 4.5,
      description: "Tangy lemon-flavored rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 14,
      cuisine: "South Indian",
      name: "Sambar Rice",
      price: 150,
      rating: 4.7,
      description: "Rice mixed with rich sambar",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 15,
      cuisine: "South Indian",
      name: "Meals",
      price: 220,
      rating: 4.9,
      description: "Unlimited South Indian meals",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 16,
      cuisine: "Desserts",
      name: "Kesari",
      price: 70,
      rating: 4.6,
      description: "Traditional semolina sweet",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 17,
      cuisine: "Desserts",
      name: "Gulab Jamun",
      price: 80,
      rating: 4.8,
      description: "Soft syrup-soaked dumplings",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      id: 18,
      cuisine: "Desserts",
      name: "Rava Kesari",
      price: 75,
      rating: 4.7,
      description: "Rich saffron-flavored kesari",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 19,
      cuisine: "Desserts",
      name: "Badam Halwa",
      price: 120,
      rating: 4.9,
      description: "Premium almond halwa",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      id: 20,
      cuisine: "Desserts",
      name: "Mysore Pak",
      price: 90,
      rating: 4.8,
      description: "Authentic ghee mysore pak",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 21,
      cuisine: "Desserts",
      name: "Filter Coffee",
      price: 50,
      rating: 4.9,
      description: "Classic South Indian filter coffee",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },
    {
      id: 22,
      cuisine: "Desserts",
      name: "Rose Milk",
      price: 70,
      rating: 4.5,
      description: "Chilled rose-flavored milk",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6cf7"
    },
    {
      id: 23,
      cuisine: "Desserts",
      name: "Lassi",
      price: 80,
      rating: 4.6,
      description: "Sweet chilled lassi",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc"
    },
    {
      id: 24,
      cuisine: "South Indian",
      name: "Vegetable Upma",
      price: 110,
      rating: 4.5,
      description: "Soft upma with vegetables",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 25,
      cuisine: "South Indian",
      name: "Appam",
      price: 130,
      rating: 4.7,
      description: "Soft Kerala-style appam",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921"
    },
    {
      id: 26,
      cuisine: "South Indian",
      name: "Podi Dosa",
      price: 150,
      rating: 4.8,
      description: "Dosa topped with podi masala",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 27,
      cuisine: "South Indian",
      name: "Set Dosa",
      price: 140,
      rating: 4.6,
      description: "Soft set of dosas",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 28,
      cuisine: "South Indian",
      name: "Curd Vada",
      price: 90,
      rating: 4.7,
      description: "Vada soaked in curd",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 29,
      cuisine: "Desserts",
      name: "Ice Cream",
      price: 90,
      rating: 4.5,
      description: "Vanilla ice cream scoop",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
    },
    {
      id: 30,
      cuisine: "Desserts",
      name: "Payasam",
      price: 90,
      rating: 4.8,
      description: "Traditional South Indian kheer",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    }
  ]
},
13: {
  name: "Sangeetha",
  description: "Traditional South Indian vegetarian restaurant serving delicious tiffin, meals, and sweets.",
  logo: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
  coverImage: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
  rating: 4.4,
  totalRatings: "65K+",
  cuisines: [
    "South Indian",
    "Desserts"
  ],
  deliveryTime: "25-35 mins",
  costForTwo: "₹350 for two",
  location: "Chennai",
  offers: [
    "25% OFF up to ₹125",
    "Free Sweet on orders above ₹399",
    "Free Delivery above ₹299"
  ],
  menu: [
    {
      id: 1,
      cuisine: "South Indian",
      name: "Mini Tiffin",
      price: 199,
      rating: 4.8,
      description: "Complete breakfast platter with multiple items",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 2,
      cuisine: "South Indian",
      name: "Masala Dosa",
      price: 125,
      rating: 4.8,
      description: "Golden crispy dosa with potato masala",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 3,
      cuisine: "South Indian",
      name: "Plain Dosa",
      price: 90,
      rating: 4.6,
      description: "Classic crispy plain dosa",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 4,
      cuisine: "South Indian",
      name: "Ghee Roast",
      price: 165,
      rating: 4.8,
      description: "Extra crispy ghee roast dosa",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921"
    },
    {
      id: 5,
      cuisine: "South Indian",
      name: "Rava Dosa",
      price: 150,
      rating: 4.7,
      description: "Thin crispy semolina dosa",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 6,
      cuisine: "South Indian",
      name: "Idli (2 pcs)",
      price: 65,
      rating: 4.7,
      description: "Soft steamed idlis with chutneys",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },
    {
      id: 7,
      cuisine: "South Indian",
      name: "Medu Vada",
      price: 75,
      rating: 4.6,
      description: "Crispy medu vada",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 8,
      cuisine: "South Indian",
      name: "Pongal",
      price: 115,
      rating: 4.7,
      description: "Creamy ven pongal with ghee",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 9,
      cuisine: "South Indian",
      name: "Poori Masala",
      price: 125,
      rating: 4.5,
      description: "Fluffy pooris served with potato masala",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 10,
      cuisine: "South Indian",
      name: "Onion Uttapam",
      price: 155,
      rating: 4.6,
      description: "Soft uttapam topped with onions",
      image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4"
    },
    {
      id: 11,
      cuisine: "South Indian",
      name: "Meals",
      price: 220,
      rating: 4.9,
      description: "Traditional South Indian full meals",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 12,
      cuisine: "South Indian",
      name: "Tomato Rice",
      price: 140,
      rating: 4.5,
      description: "Flavorful tomato rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 13,
      cuisine: "South Indian",
      name: "Curd Rice",
      price: 135,
      rating: 4.7,
      description: "Refreshing curd rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 14,
      cuisine: "South Indian",
      name: "Lemon Rice",
      price: 135,
      rating: 4.5,
      description: "Tangy lemon rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 15,
      cuisine: "South Indian",
      name: "Vegetable Upma",
      price: 110,
      rating: 4.5,
      description: "Soft vegetable upma",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8"
    },
    {
      id: 16,
      cuisine: "Desserts",
      name: "Kesari",
      price: 75,
      rating: 4.7,
      description: "Traditional kesari sweet",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 17,
      cuisine: "Desserts",
      name: "Mysore Pak",
      price: 110,
      rating: 4.8,
      description: "Authentic ghee mysore pak",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      id: 18,
      cuisine: "Desserts",
      name: "Badam Halwa",
      price: 130,
      rating: 4.8,
      description: "Rich almond halwa",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 19,
      cuisine: "Desserts",
      name: "Gulab Jamun",
      price: 85,
      rating: 4.8,
      description: "Soft gulab jamuns",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      id: 20,
      cuisine: "Desserts",
      name: "Payasam",
      price: 90,
      rating: 4.7,
      description: "Traditional South Indian kheer",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      id: 21,
      cuisine: "Desserts",
      name: "Filter Coffee",
      price: 55,
      rating: 4.9,
      description: "Authentic South Indian filter coffee",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },
    {
      id: 22,
      cuisine: "Desserts",
      name: "Rose Milk",
      price: 70,
      rating: 4.6,
      description: "Refreshing rose milk",
      image: "https://images.unsplash.com/photo-1551024709-8f23befc6cf7"
    },
    {
      id: 23,
      cuisine: "Desserts",
      name: "Lassi",
      price: 80,
      rating: 4.6,
      description: "Sweet chilled lassi",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc"
    },
    {
      id: 24,
      cuisine: "Desserts",
      name: "Falooda",
      price: 165,
      rating: 4.8,
      description: "Falooda topped with ice cream",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
    },
    {
      id: 25,
      cuisine: "Desserts",
      name: "Vanilla Ice Cream",
      price: 90,
      rating: 4.5,
      description: "Classic vanilla ice cream",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
    },
    {
      id: 26,
      cuisine: "South Indian",
      name: "Set Dosa",
      price: 145,
      rating: 4.7,
      description: "Soft fluffy set dosa",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 27,
      cuisine: "South Indian",
      name: "Podi Dosa",
      price: 165,
      rating: 4.8,
      description: "Spicy podi masala dosa",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976"
    },
    {
      id: 28,
      cuisine: "South Indian",
      name: "Curd Vada",
      price: 90,
      rating: 4.6,
      description: "Vada soaked in seasoned curd",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc"
    },
    {
      id: 29,
      cuisine: "Desserts",
      name: "Chocolate Brownie",
      price: 120,
      rating: 4.7,
      description: "Warm chocolate brownie",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      id: 30,
      cuisine: "Desserts",
      name: "Fruit Salad with Ice Cream",
      price: 170,
      rating: 4.8,
      description: "Fresh fruits served with vanilla ice cream",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
    }
  ]
},


16: {
  name: "Paradise Biryani",
  description: "Hyderabad's iconic biryani with authentic dum-cooked flavors.",
  logo: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0",
  coverImage: "https://images.unsplash.com/photo-1642821373181-696a54913e93",
  rating: 4.5,
  totalRatings: "120K+",
  cuisines: ["Biryani", "Asian"],
  deliveryTime: "30-40 mins",
  costForTwo: "₹700 for two",
  location: "Hyderabad",
  offers: [
    "25% OFF up to ₹125",
    "Free Delivery above ₹499",
    "Free Coke on orders above ₹699"
  ],
  menu: [
    {
      id: 1,
      cuisine: "Biryani",
      name: "Chicken Dum Biryani",
      price: 320,
      rating: 4.9,
      description: "Authentic Hyderabadi chicken biryani",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0"
    },
    {
      id: 2,
      cuisine: "Biryani",
      name: "Mutton Dum Biryani",
      price: 390,
      rating: 4.9,
      description: "Tender mutton cooked with aromatic rice",
      image: "https://images.unsplash.com/photo-1642821373181-696a54913e93"
    },
    {
      id: 3,
      cuisine: "Biryani",
      name: "Egg Biryani",
      price: 220,
      rating: 4.6,
      description: "Flavorful dum egg biryani",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 4,
      cuisine: "Asian",
      name: "Chicken Fried Rice",
      price: 240,
      rating: 4.5,
      description: "Wok-tossed chicken fried rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 5,
      cuisine: "Asian",
      name: "Chicken Noodles",
      price: 230,
      rating: 4.5,
      description: "Stir-fried noodles with chicken",
      image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d"
    },
    {
      id: 6,
      cuisine: "Asian",
      name: "Chicken Manchurian",
      price: 260,
      rating: 4.7,
      description: "Spicy Indo-Chinese chicken",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 7,
      cuisine: "Biryani",
      name: "Veg Biryani",
      price: 210,
      rating: 4.4,
      description: "Vegetable dum biryani",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    },
    {
      id: 8,
      cuisine: "Asian",
      name: "Spring Rolls",
      price: 180,
      rating: 4.5,
      description: "Crispy vegetable spring rolls",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },
    {
      id: 9,
      cuisine: "Asian",
      name: "Dragon Chicken",
      price: 280,
      rating: 4.8,
      description: "Spicy crispy dragon chicken",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 10,
      cuisine: "Biryani",
      name: "Family Chicken Biryani",
      price: 899,
      rating: 4.9,
      description: "Serves 4 people",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0"
    },
    {
      id: 11,
      cuisine: "Asian",
      name: "Fresh Lime Soda",
      price: 80,
      rating: 4.5,
      description: "Refreshing lime soda",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859"
    },
    {
      id: 12,
      cuisine: "Asian",
      name: "Brownie with Ice Cream",
      price: 170,
      rating: 4.7,
      description: "Warm brownie served with vanilla ice cream",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    }
  ]
},
17: {
  name: "Behrouz Biryani",
  description: "Royal Mughlai-style biryanis crafted with premium ingredients and rich flavors.",
  logo: "https://images.unsplash.com/photo-1642821373181-696a54913e93",
  coverImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
  rating: 4.4,
  totalRatings: "90K+",
  cuisines: ["Biryani", "Asian"],
  deliveryTime: "30-40 mins",
  costForTwo: "₹650 for two",
  location: "Chennai",
  offers: [
    "30% OFF up to ₹150",
    "Free Dessert on orders above ₹599",
    "Free Delivery above ₹399"
  ],
  menu: [
    {
      id: 1,
      cuisine: "Biryani",
      name: "Royal Chicken Biryani",
      price: 330,
      rating: 4.8,
      description: "Royal-style chicken dum biryani",
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
    },
    {
      id: 2,
      cuisine: "Biryani",
      name: "Royal Mutton Biryani",
      price: 410,
      rating: 4.9,
      description: "Slow-cooked mutton biryani",
      image: "https://images.unsplash.com/photo-1642821373181-696a54913e93"
    },
    {
      id: 3,
      cuisine: "Biryani",
      name: "Paneer Biryani",
      price: 240,
      rating: 4.6,
      description: "Paneer dum biryani",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    },
    {
      id: 4,
      cuisine: "Asian",
      name: "Chicken Fried Rice",
      price: 240,
      rating: 4.5,
      description: "Classic chicken fried rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 5,
      cuisine: "Asian",
      name: "Chicken Hakka Noodles",
      price: 230,
      rating: 4.5,
      description: "Hakka noodles with chicken",
      image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d"
    },
    {
      id: 6,
      cuisine: "Asian",
      name: "Chicken Manchurian",
      price: 260,
      rating: 4.7,
      description: "Indo-Chinese chicken manchurian",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 7,
      cuisine: "Biryani",
      name: "Egg Biryani",
      price: 220,
      rating: 4.5,
      description: "Classic egg biryani",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19"
    },
    {
      id: 8,
      cuisine: "Asian",
      name: "Veg Spring Rolls",
      price: 180,
      rating: 4.4,
      description: "Crispy vegetable rolls",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
    },
    {
      id: 9,
      cuisine: "Asian",
      name: "Dragon Chicken",
      price: 280,
      rating: 4.8,
      description: "Spicy crispy chicken",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      id: 10,
      cuisine: "Biryani",
      name: "Family Feast Biryani",
      price: 949,
      rating: 4.9,
      description: "Perfect for 4-5 people",
      image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
    },
    {
      id: 11,
      cuisine: "Asian",
      name: "Fresh Lime Soda",
      price: 80,
      rating: 4.5,
      description: "Refreshing lime soda",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859"
    },
    {
      id: 12,
      cuisine: "Asian",
      name: "Chocolate Brownie",
      price: 160,
      rating: 4.7,
      description: "Rich chocolate brownie",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    }
  ]
},

19: {
  name: "Meghana Foods",
  description: "Famous Bengaluru restaurant known for flavorful biryanis.",
  logo: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
  coverImage: "https://images.unsplash.com/photo-1642821373181-696a54913e93",
  rating: 4.6,
  totalRatings: "110K+",
  cuisines: ["Biryani", "South Indian"],
  deliveryTime: "35-45 mins",
  costForTwo: "₹750 for two",
  location: "Bangalore",
  offers: [
    "25% OFF up to ₹125",
    "Free Delivery above ₹499",
    "Free Dessert above ₹699"
  ],
  menu: [
    { id: 1, cuisine: "Biryani", name: "Chicken Biryani", price: 320, rating: 4.9, description: "Signature chicken biryani", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a" },
    { id: 2, cuisine: "Biryani", name: "Mutton Biryani", price: 410, rating: 4.9, description: "Slow-cooked mutton biryani", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93" },
    { id: 3, cuisine: "Biryani", name: "Egg Biryani", price: 220, rating: 4.6, description: "Classic egg biryani", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19" },
    { id: 4, cuisine: "South Indian", name: "Chicken Kabab", price: 280, rating: 4.8, description: "Juicy grilled chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    { id: 5, cuisine: "South Indian", name: "Chicken 65", price: 260, rating: 4.8, description: "Spicy chicken starter", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    { id: 6, cuisine: "South Indian", name: "Butter Chicken", price: 310, rating: 4.8, description: "Creamy butter chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    { id: 7, cuisine: "South Indian", name: "Butter Naan", price: 60, rating: 4.6, description: "Soft butter naan", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 8, cuisine: "South Indian", name: "Veg Meals", price: 220, rating: 4.5, description: "Traditional veg meals", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
    { id: 9, cuisine: "Desserts", name: "Gulab Jamun", price: 90, rating: 4.7, description: "Soft gulab jamuns", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { id: 10, cuisine: "Desserts", name: "Brownie", price: 140, rating: 4.6, description: "Chocolate brownie", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { id: 11, cuisine: "Desserts", name: "Fresh Lime", price: 80, rating: 4.5, description: "Fresh lime juice", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859" },
    { id: 12, cuisine: "Biryani", name: "Family Pack Biryani", price: 899, rating: 4.9, description: "Serves 4 people", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a" }
  ]
},

21: {
  name: "Ibaco",
  description: "Create your own ice cream happiness.",
  logo: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
  coverImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
  rating: 4.7,
  totalRatings: "18K+",
  cuisines: ["Ice Cream", "Desserts", "Shakes"],
  deliveryTime: "20-25 mins",
  costForTwo: "₹300 for two",
  location: "Chennai",
  offers: [
    "Buy 1 Get 1 Sundae",
    "20% OFF up to ₹100",
    "Free Delivery above ₹249"
  ],
  menu: [
    { id: 1, cuisine: "Ice Cream", name: "Belgian Chocolate", price: 180, rating: 4.9, description: "Rich Belgian chocolate scoop", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { id: 2, cuisine: "Ice Cream", name: "Black Currant", price: 170, rating: 4.8, description: "Creamy black currant delight", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { id: 3, cuisine: "Ice Cream", name: "Butterscotch", price: 160, rating: 4.7, description: "Crunchy butterscotch flavor", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { id: 4, cuisine: "Desserts", name: "Brownie Sundae", price: 240, rating: 4.9, description: "Brownie topped with ice cream", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { id: 5, cuisine: "Desserts", name: "Hot Chocolate Fudge", price: 260, rating: 4.8, description: "Chocolate fudge sundae", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { id: 6, cuisine: "Shakes", name: "Oreo Shake", price: 220, rating: 4.7, description: "Creamy Oreo milkshake", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc" },
    { id: 7, cuisine: "Shakes", name: "Mango Shake", price: 190, rating: 4.6, description: "Fresh mango milkshake", image: "https://images.unsplash.com/photo-1551024709-8f23befc6cf7" },
    { id: 8, cuisine: "Ice Cream", name: "Vanilla Family Pack", price: 320, rating: 4.8, description: "Classic vanilla family pack", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { id: 9, cuisine: "Desserts", name: "Chocolate Cone", price: 90, rating: 4.5, description: "Chocolate cone ice cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { id: 10, cuisine: "Desserts", name: "Fruit Sundae", price: 210, rating: 4.7, description: "Mixed fruit ice cream sundae", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" }
  ]
},

23: {
  name: "Theobroma",
  description: "Freshly baked cakes, brownies and desserts.",
  logo: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  coverImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  rating: 4.8,
  totalRatings: "30K+",
  cuisines: ["Bakery", "Desserts", "Coffee"],
  deliveryTime: "25-35 mins",
  costForTwo: "₹500 for two",
  location: "Mumbai",
  offers: [
    "Free Brownie above ₹499",
    "25% OFF up to ₹120",
    "Free Delivery"
  ],
  menu: [
    { id: 1, cuisine: "Bakery", name: "Chocolate Truffle Cake", price: 650, rating: 4.9, description: "Rich chocolate truffle cake", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
    { id: 2, cuisine: "Bakery", name: "Red Velvet Cake", price: 720, rating: 4.9, description: "Cream cheese red velvet cake", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
    { id: 3, cuisine: "Desserts", name: "Brownie", price: 180, rating: 4.8, description: "Classic chocolate brownie", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
    { id: 4, cuisine: "Desserts", name: "Cheesecake", price: 240, rating: 4.8, description: "Creamy baked cheesecake", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad" },
    { id: 5, cuisine: "Bakery", name: "Croissant", price: 120, rating: 4.6, description: "Fresh butter croissant", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff" },
    { id: 6, cuisine: "Coffee", name: "Cappuccino", price: 190, rating: 4.7, description: "Hot cappuccino", image: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
    { id: 7, cuisine: "Coffee", name: "Cold Coffee", price: 210, rating: 4.7, description: "Creamy cold coffee", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c" },
    { id: 8, cuisine: "Desserts", name: "Blueberry Muffin", price: 150, rating: 4.6, description: "Soft blueberry muffin", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },
    { id: 9, cuisine: "Bakery", name: "Chocolate Cookie", price: 90, rating: 4.5, description: "Fresh baked cookie", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e" },
    { id: 10, cuisine: "Desserts", name: "Tiramisu", price: 280, rating: 4.8, description: "Classic Italian dessert", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9" }
  ]
},
28: {
  name: "Faasos",
  description: "India's favorite wraps and rolls.",
  logo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
  rating: 4.5,
  totalRatings: "40K+",
  cuisines: ["Wraps", "Rolls", "Fast Food"],
  deliveryTime: "25-35 mins",
  costForTwo: "₹400 for two",
  location: "Bangalore",
  offers: [
    "Flat ₹100 OFF",
    "Buy 2 Rolls Get 1 Free",
    "Free Delivery above ₹299"
  ],
  menu: [
    { id: 1, cuisine: "Wraps", name: "Chicken Tikka Wrap", price: 229, rating: 4.8, description: "Grilled chicken tikka wrap", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85" },
    { id: 2, cuisine: "Wraps", name: "Paneer Tikka Wrap", price: 199, rating: 4.7, description: "Paneer tikka roll", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 3, cuisine: "Wraps", name: "Double Chicken Wrap", price: 269, rating: 4.9, description: "Loaded chicken wrap", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85" },
    { id: 4, cuisine: "Fast Food", name: "Cheesy Fries", price: 149, rating: 4.6, description: "Fries with cheese sauce", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },
    { id: 5, cuisine: "Wraps", name: "Veg Mayo Wrap", price: 169, rating: 4.5, description: "Veg wrap with mayo", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 6, cuisine: "Fast Food", name: "Chicken Popcorn", price: 179, rating: 4.6, description: "Crispy popcorn chicken", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
    { id: 7, cuisine: "Wraps", name: "Mexican Chicken Roll", price: 249, rating: 4.8, description: "Spicy Mexican chicken roll", image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85" },
    { id: 8, cuisine: "Fast Food", name: "Peri Peri Fries", price: 129, rating: 4.5, description: "Spicy peri peri fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877" },
    { id: 9, cuisine: "Beverages", name: "Cold Coffee", price: 99, rating: 4.4, description: "Refreshing cold coffee", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c" },
    { id: 10, cuisine: "Desserts", name: "Chocolate Brownie", price: 99, rating: 4.6, description: "Warm chocolate brownie", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" }
  ]
},
15: {
  name: "Thalappakatti",
  description: "Authentic Dindigul-style biryani with rich South Indian flavors.",
  logo: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
  coverImage: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
  rating: 4.6,
  totalRatings: "35K+",
  cuisines: ["Biryani", "South Indian"],
  deliveryTime: "35-45 mins",
  costForTwo: "₹750 for two",
  location: "Chennai",
  offers: [
    "Flat ₹125 OFF",
    "Free Delivery above ₹499",
    "20% OFF up to ₹150"
  ],
  menu: [
    { id: 1, cuisine: "Biryani", name: "Chicken Biryani", price: 320, rating: 4.9, description: "Signature Dindigul chicken biryani", image: "https://images.unsplash.com/photo-1563379091339-03246963d29d" },
    { id: 2, cuisine: "Biryani", name: "Mutton Biryani", price: 420, rating: 4.9, description: "Authentic mutton biryani", image: "https://images.unsplash.com/photo-1642821373181-696a54913e93" },
    { id: 3, cuisine: "Biryani", name: "Egg Biryani", price: 220, rating: 4.6, description: "Aromatic egg dum biryani", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19" },
    { id: 4, cuisine: "Biryani", name: "Veg Biryani", price: 210, rating: 4.5, description: "Flavorful vegetable biryani", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 5, cuisine: "South Indian", name: "Chicken 65", price: 240, rating: 4.8, description: "Crispy spicy chicken", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
    { id: 6, cuisine: "South Indian", name: "Pepper Chicken", price: 260, rating: 4.7, description: "Pepper chicken fry", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2" },
    { id: 7, cuisine: "South Indian", name: "Fish Fry", price: 280, rating: 4.7, description: "Traditional fish fry", image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44" },
    { id: 8, cuisine: "South Indian", name: "Parotta (2 pcs)", price: 70, rating: 4.5, description: "Soft layered parottas", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 9, cuisine: "South Indian", name: "Kothu Parotta", price: 190, rating: 4.8, description: "Shredded parotta with spices", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 10, cuisine: "Desserts", name: "Gulab Jamun", price: 90, rating: 4.7, description: "Soft gulab jamun", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" }
  ]
},
12: {
  name: "A2B",
  description: "Traditional South Indian meals, tiffin and sweets.",
  logo: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
  coverImage: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
  rating: 4.5,
  totalRatings: "40K+",
  cuisines: ["South Indian", "Desserts"],
  deliveryTime: "25-35 mins",
  costForTwo: "₹350 for two",
  location: "Vellore",
  offers: [
    "Free Sweet above ₹399",
    "20% OFF up to ₹100",
    "Free Delivery"
  ],
  menu: [
    { id: 1, cuisine: "South Indian", name: "Idli (2 pcs)", price: 60, rating: 4.8, description: "Soft steamed idlis", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc" },
    { id: 2, cuisine: "South Indian", name: "Ghee Roast Dosa", price: 140, rating: 4.9, description: "Crispy ghee roast dosa", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
    { id: 3, cuisine: "South Indian", name: "Masala Dosa", price: 120, rating: 4.8, description: "Classic masala dosa", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
    { id: 4, cuisine: "South Indian", name: "Pongal", price: 110, rating: 4.7, description: "Creamy ven pongal", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
    { id: 5, cuisine: "South Indian", name: "Poori Masala", price: 130, rating: 4.6, description: "Poori with potato masala", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836" },
    { id: 6, cuisine: "South Indian", name: "Meals", price: 220, rating: 4.9, description: "Unlimited South Indian meals", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
    { id: 7, cuisine: "South Indian", name: "Curd Rice", price: 130, rating: 4.8, description: "Refreshing curd rice", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19" },
    { id: 8, cuisine: "South Indian", name: "Lemon Rice", price: 130, rating: 4.6, description: "Tangy lemon rice", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19" },
    { id: 9, cuisine: "Desserts", name: "Mysore Pak", price: 90, rating: 4.8, description: "Traditional Mysore Pak", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
    { id: 10, cuisine: "Desserts", name: "Gulab Jamun", price: 80, rating: 4.7, description: "Soft gulab jamuns", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" }
  ]
},


};






export default restaurantMenus;