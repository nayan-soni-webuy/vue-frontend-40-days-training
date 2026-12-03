//basket operations- add to basket, remove from basket..
//each func will retun new basket instead of updating old basked..

// add prod.. to basket, if already added increase its quantity.. 
const addToBasket = (basket, product) => {
    // console.log(product);
    const alreadyInBasket = basket.some((item) => {
        return item.id === product.id
    });

    if(alreadyInBasket) {
        return basket.map((item) => {
            return item.id === product.id ? {...item, quantity: item.quantity + 1} : item;
        });
    }

    //ni h to basket me dalo
    const {id, name, price} = product;
    return [...basket, {id, name, price, quantity: 1}];

};

//----------remove prodcut from basket------
const removeFromBasket = (basket, productId) => {
    return basket.filter((item) => {
        return item.id !== productId
    });
} 

// ------- update quantity of any product in basket --------
// if quantity is 0 or lesser then remove from basket 
const updateBasketProductQuantity = (basket, productId, quantity) => { //(existingbasket, product id, updateto quantity)
    if(quantity <= 0) {
        return removeFromBasket(basket, productId);
    }
    return basket.map((item) => {
        return item.id === productId ? {...item, quantity} : item;
    });
}


// basket summary: total items, sub-total, delivery charge, final total
// free delivery limit or delivery charg region ke acc config se aayenge (later)
const getBasketSummary = (basket, freeDeliveryLimit = 100, deliveryCharge = 0) => {
    
    //total quantity of products
    const itemCount = basket.reduce((count, item) => {
        return count + item.quantity;
    }, 0);
    //products ka total price
    const subtotal = basket.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    },0);
    //subtotal + delivery
    const delivery = subtotal >= freeDeliveryLimit || subtotal === 0
        ? 0
        : deliveryCharge;

    return {
        itemCount, //total items
        subtotal: Math.round(subtotal * 100) /100, //subtotal of all items
        delivery, //delivery charg
        total: Math.round((subtotal + delivery) * 100) /100,
    };
};

// before login guest basket, after login saved basket ko add krna h 
// ...baskets se jitne chahe baskets pas kr sakr h 
const mergeBaskets = (...baskets) => {
    
    return baskets.reduce((merged, basket) => {
        let result = merged;
        basket.forEach((item) => {
            for(let i = 0; i < item.quantity; i++) {
                result = addToBasket(result, item);
            }
        });
        return result; 
    }, []); //initally merged basket empty array h

};

